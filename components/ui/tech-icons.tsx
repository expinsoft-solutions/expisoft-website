"use client";

import React from "react";

// Method 2: Import SVGs as React components (requires SVGR configuration)
import NextjsIcon from "devicon/icons/nextjs/nextjs-original.svg";
import ReactIconComponent from "devicon/icons/react/react-original.svg";
import TypescriptIcon from "devicon/icons/typescript/typescript-original.svg";
import TailwindcssIcon from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import NodejsIcon from "devicon/icons/nodejs/nodejs-original.svg";
import PythonIcon from "devicon/icons/python/python-original.svg";
import AwsIcon from "devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg";
import DockerIcon from "devicon/icons/docker/docker-original.svg";
import PostgresqlIcon from "devicon/icons/postgresql/postgresql-original.svg";
import GraphqlIcon from "devicon/icons/graphql/graphql-plain.svg";
import FramermotionIcon from "devicon/icons/framermotion/framermotion-original.svg";
import VercelIcon from "devicon/icons/vercel/vercel-original.svg";
import SupabaseIcon from "devicon/icons/supabase/supabase-original.svg";

/**
 * Individual exports help Next.js resolve client components more reliably.
 */
export const IconNextJS = (props: React.SVGProps<SVGSVGElement>) => (
  <NextjsIcon {...props} />
);
export const IconReact = (props: React.SVGProps<SVGSVGElement>) => (
  <ReactIconComponent {...props} />
);
export const IconTypeScript = (props: React.SVGProps<SVGSVGElement>) => (
  <TypescriptIcon {...props} />
);
export const IconTailwind = (props: React.SVGProps<SVGSVGElement>) => (
  <TailwindcssIcon {...props} />
);
export const IconNodeJS = (props: React.SVGProps<SVGSVGElement>) => (
  <NodejsIcon {...props} />
);
export const IconPython = (props: React.SVGProps<SVGSVGElement>) => (
  <PythonIcon {...props} />
);
export const IconAWS = (props: React.SVGProps<SVGSVGElement>) => (
  <AwsIcon {...props} />
);
export const IconDocker = (props: React.SVGProps<SVGSVGElement>) => (
  <DockerIcon {...props} />
);
export const IconPostgreSQL = (props: React.SVGProps<SVGSVGElement>) => (
  <PostgresqlIcon {...props} />
);
export const IconGraphQL = (props: React.SVGProps<SVGSVGElement>) => (
  <GraphqlIcon fill="#E10098" {...props} />
);
export const IconFramer = (props: React.SVGProps<SVGSVGElement>) => (
  <FramermotionIcon {...props} />
);
export const IconVercel = (props: React.SVGProps<SVGSVGElement>) => (
  <VercelIcon {...props} />
);
export const IconSupabase = (props: React.SVGProps<SVGSVGElement>) => (
  <SupabaseIcon {...props} />
);

export const TechIcons = {
  NextJS: IconNextJS,
  React: IconReact,
  TypeScript: IconTypeScript,
  Tailwind: IconTailwind,
  NodeJS: IconNodeJS,
  Python: IconPython,
  AWS: IconAWS,
  Docker: IconDocker,
  PostgreSQL: IconPostgreSQL,
  GraphQL: IconGraphQL,
  Framer: IconFramer,
  Vercel: IconVercel,
  Supabase: IconSupabase,
};
