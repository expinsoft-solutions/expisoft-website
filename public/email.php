<?php
// Prevent direct access
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit;
}

// Configuration
$param_sendgrid_api_key = 'REDACTED_SENDGRID_API_KEY';
$admin_email = 'contact@expinsoft.com';
$sender_email = 'contact@expinsoft.com'; // Must be verified in SendGrid

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid Request']);
    exit;
}

// Sanitize inputs
$firstName = htmlspecialchars(strip_tags($input['firstName'] ?? ''));
$lastName = htmlspecialchars(strip_tags($input['lastName'] ?? ''));
$contactNumber = htmlspecialchars(strip_tags($input['contactNumber'] ?? 'N/A'));
$email = filter_var($input['email'] ?? '', FILTER_VALIDATE_EMAIL);
$message = htmlspecialchars(strip_tags($input['message'] ?? ''));

// Validate inputs
if (!$firstName || !$lastName || !$email || !$message) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

// Function to send email via SendGrid API
function sendGridEmail($apiKey, $to, $from, $subject, $htmlContent, $replyTo = null) {
    $url = 'https://api.sendgrid.com/v3/mail/send';
    
    $data = [
        'personalizations' => [
            [
                'to' => [
                    ['email' => $to]
                ],
                'subject' => $subject
            ]
        ],
        'from' => [
            'email' => $from,
            'name' => 'ExpinSoft Website'
        ],
        'content' => [
            [
                'type' => 'text/html',
                'value' => $htmlContent
            ]
        ]
    ];

    if ($replyTo) {
        $data['reply_to'] = ['email' => $replyTo];
    }

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return $httpCode >= 200 && $httpCode < 300;
}

// 1. Send Admin Email
$adminHtml = "
<div style='font-family: Arial, sans-serif; color: #333;'>
    <h2 style='color: #2563eb;'>New Contact Form Submission</h2>
    <p><strong>Name:</strong> $firstName $lastName</p>
    <p><strong>Email:</strong> $email</p>
    <p><strong>Contact Number:</strong> $contactNumber</p>
    <hr style='border: 1px solid #eee; margin: 20px 0;' />
    <p><strong>Message:</strong></p>
    <div style='background-color: #f9fafb; padding: 15px; border-radius: 5px;'>
        " . nl2br($message) . "
    </div>
</div>";

$adminSent = sendGridEmail($param_sendgrid_api_key, $admin_email, $sender_email, "New Lead: $firstName $lastName", $adminHtml, $email);

// 2. Send User Auto-Response
$userHtml = "
<div style=\"font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #020817; color: #f8fafc; border-radius: 10px; overflow: hidden; border: 1px solid #1e293b;\">
    <div style=\"background-color: #0f172a; padding: 30px; text-align: center; border-bottom: 1px solid #1e293b;\">
        <h1 style=\"margin: 0; color: #3b82f6; font-size: 24px; letter-spacing: 1px;\">EXPINSOFT</h1>
    </div>
    <div style=\"padding: 40px; line-height: 1.6;\">
        <h2 style=\"color: #f8fafc; margin-top: 0;\">Hi $firstName,</h2>
        <p style=\"color: #94a3b8; font-size: 16px;\">Thank you for reaching out to us. We have received your message and our team is already reviewing it.</p>
        <div style=\"background-color: #1e293b; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #3b82f6;\">
            <p style=\"margin: 0; color: #e2e8f0; font-size: 14px;\">\"We usually respond within 24 hours.\"</p>
        </div>
        <p style=\"color: #94a3b8; margin-top: 40px;\">Best regards,<br/><strong style=\"color: #f8fafc;\">The ExpinSoft Team</strong></p>
    </div>
    <div style=\"background-color: #0f172a; padding: 20px; text-align: center; border-top: 1px solid #1e293b; font-size: 12px; color: #475569;\">
        <p style=\"margin: 5px 0;\">&copy; " . date("Y") . " ExpinSoft. All rights reserved.</p>
    </div>
</div>";

$userSent = sendGridEmail($param_sendgrid_api_key, $email, $sender_email, "We received your message - ExpinSoft", $userHtml);

if ($adminSent) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send message. Please try again.']);
}
?>
