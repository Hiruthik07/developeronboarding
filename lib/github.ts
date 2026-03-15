import "server-only";

import { Octokit } from "@octokit/rest";
import fs from "fs";
import git from "isomorphic-git";
import http from "isomorphic-git/http/node";
import path from "path";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const LightningFS = require("@isomorphic-git/lightning-fs");

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

const MOCK_ENABLED = process.env.MOCK_GITHUB_API === "true";
let mockState = {
  rateLimit: 5000,
  remaining: 4999,
  used: 1
};

export function consumeGitHubMockState() {
  if (!MOCK_ENABLED) return null;
  const state = { ...mockState };
  mockState.remaining = Math.max(0, mockState.remaining - 1);
  mockState.used++;
  return state;
}

const fileSchema = z.object({
  path: z.string(),
  type: z.enum(["blob", "tree"]),
  sha: z.string()
});

const treeSchema = z.object({
  tree: z.array(fileSchema),
  truncated: z.boolean()
});

export async function getFileTree(owner: string, name: string, token?: string) {
  if (MOCK_ENABLED && mockState.remaining === 0) {
    console.warn("Mock GitHub API rate limit reached. Returning empty tree.");
    return [];
  }

  const dir = path.join(process.cwd(), "repos", name);
  const fs = new LightningFS(dir);

  try {
    await git.clone({
      fs,
      http,
      dir: ".",
      url: `https://github.com/${owner}/${name}`,
      singleBranch: true,
      depth: 1,
      headers: token ? { Authorization: `token ${token}` } : {}
    });

    const files = await git.listFiles({ fs, dir: "." });
    return files.map((file) => ({ path: file, type: "blob", sha: "" }));
  } catch (error) {
    console.error(`Failed to clone repository ${owner}/${name}:`, error);
    throw new Error(`Failed to clone repository: ${error.message}`);
  } finally {
    // Clean up the cloned repository
    try {
      fs.promises.rmdir(dir, { recursive: true });
    } catch (cleanupError) {
      console.error(`Failed to clean up repository directory ${dir}:`, cleanupError);
    }
  }
}

export async function getRepoDetails(owner: string, name: string, token?: string) {
  // GitHub REST API expects a `repo` param, not `name`.
  const octokit = new Octokit({ auth: token });
  const { data } = await octokit.repos.get({ owner, repo: name });
  return data;
}

export async function getLanguages(owner: string, name: string, token?: string) {
  const octokit = new Octokit({ auth: token });
  const { data } = await octokit.repos.listLanguages({ owner, repo: name });
  return data;
}

export async function getPullRequests(owner: string, name: string, token?: string, count = 10) {
  const octokit = new Octokit({ auth: token });
  const { data } = await octokit.pulls.list({
	owner,
	repo: name,
	state: "all",
	per_page: count,
	sort: "updated",
	direction: "desc"
  });
  return data;
}

export async function getReadme(owner: string, name: string, token?: string) {
  const octokit = new Octokit({ auth: token });
  try {
	const { data } = await octokit.repos.getReadme({ owner, repo: name });
	const content = Buffer.from(data.content, "base64").toString("utf-8");
	return content;
  } catch (error) {
	// If README doesn't exist we just return an empty string.
	if ((error as any)?.status === 404) {
	  return "";
	}
	throw error;
  }
}

export async function getRepository(id: string, userId: string) {
  return await prisma.repository.findFirst({
    where: { id, userId }
  });
}
