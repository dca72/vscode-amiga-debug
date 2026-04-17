import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';

function resolveProfileOutputDir(configuredPath: string): string {
	const trimmedPath = configuredPath.trim();
	if (!trimmedPath) {
		return os.tmpdir();
	}
	if (path.isAbsolute(trimmedPath)) {
		return trimmedPath;
	}

	const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
	return path.join(workspaceFolder || os.tmpdir(), trimmedPath);
}

export function getProfileOutputDir(): string {
	const config = vscode.workspace.getConfiguration('amiga');
	const profileDir = resolveProfileOutputDir(config.get<string>('profileOutputPath', 'amigaprofile'));
	fs.mkdirSync(profileDir, { recursive: true });
	return profileDir;
}
