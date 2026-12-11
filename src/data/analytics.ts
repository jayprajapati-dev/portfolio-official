/**
 * Supporting content for the AI workflow and cloud sections.
 * No synthetic metrics — these are descriptive labels only.
 */

export const aiWorkflowSteps = [
  {
    id: "idea",
    label: "Idea",
    detail: "Define the problem and outcome before touching any tool.",
  },
  {
    id: "research",
    label: "Research",
    detail: "Study real implementations, docs and existing patterns.",
  },
  {
    id: "prompt",
    label: "Prompt",
    detail: "Write precise, contextual prompts — the skill I actively sharpen.",
  },
  {
    id: "ai-build",
    label: "AI Development",
    detail: "Agents generate structure and code under my direction.",
  },
  {
    id: "implement",
    label: "Implementation",
    detail: "I review, adapt and integrate the output into the real app.",
  },
  {
    id: "test",
    label: "Testing",
    detail: "Debug, verify behaviour and check edge cases myself.",
  },
  {
    id: "deploy",
    label: "Deployment",
    detail: "Ship to Vercel / Supabase and monitor what breaks.",
  },
];

export const cloudLayers = [
  {
    id: "edge",
    name: "Edge & DNS",
    nodes: ["Route 53 · DNS", "CloudFront · CDN"],
  },
  {
    id: "compute",
    name: "Compute",
    nodes: ["EC2 · Instances", "Lambda · Functions", "ECS / Fargate · Containers"],
  },
  {
    id: "data",
    name: "Storage & Data",
    nodes: ["S3 · Objects", "EBS · Volumes", "RDS · Managed DB"],
  },
  {
    id: "network",
    name: "Networking & Security",
    nodes: ["VPC · Isolated network", "Security Groups · Firewalls", "IAM · Permissions"],
  },
];
