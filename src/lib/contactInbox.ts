import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

export type ContactInquiry = {
  receivedAt: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  projectType: string;
  message: string;
};

function inboxFilePath() {
  const root = process.env.VERCEL ? "/tmp" : path.join(process.cwd(), "data");
  return { root, file: path.join(root, "contact-inbox.jsonl") };
}

export async function saveContactInquiry(inquiry: ContactInquiry) {
  const { root, file } = inboxFilePath();
  await mkdir(root, { recursive: true });
  await appendFile(file, `${JSON.stringify(inquiry)}\n`, "utf8");
  return file;
}
