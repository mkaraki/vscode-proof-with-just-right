import * as vscode from 'vscode';
import { processDefault, processHtml } from './jsProof';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "proof-with-just-right" is now active!');

	const config = vscode.workspace.getConfiguration('proof-with-just-right');
	const proofWithJustRightPath = config.get<string>('justRightPath');
	if (!proofWithJustRightPath || proofWithJustRightPath === '') {
		vscode.window.showErrorMessage('Just Right path is not set in settings.');
	}

	// ======================================================
	// Plain text (pass file as is)
	// ======================================================

	const disposableCommandProofTextWithJustRight = vscode.commands.registerCommand('proof-with-just-right.proofTextWithJustRight', () => {
		const activeEditor = vscode.window.activeTextEditor;
		if (!activeEditor) {
			vscode.window.showErrorMessage('No active editor found.');
			return;
		}
		const fileName = activeEditor.document.fileName;
		if (!fileName) {
			vscode.window.showErrorMessage('No file name found. Please save file before proofing.');
			return;
		}
		if (activeEditor.document.isDirty) {
			vscode.window.showErrorMessage('File is not saved. Please save the file before proofing.');
			return;
		}
		const filePath = activeEditor.document.fileName;

		processDefault(filePath, []);
	});
	context.subscriptions.push(disposableCommandProofTextWithJustRight);

	// ======================================================
	// HTML file
	// ======================================================

	const disposableCommandProofHtmlWithJustRight = vscode.commands.registerCommand('proof-with-just-right.proofHtmlWithJustRight', () => { 
		const activeEditor = vscode.window.activeTextEditor;
		if (!activeEditor) {
			vscode.window.showErrorMessage('No active editor found.');
			return;
		}

		const fileName = activeEditor.document.fileName;
		if (!fileName) {
			vscode.window.showErrorMessage('No file name found. Please save file before proofing.');
			return;
		}

		if (activeEditor.document.isDirty) {
			vscode.window.showErrorMessage('File is not saved. Please save the file before proofing.');
			return;
		}

		processHtml(fileName);
	});
	context.subscriptions.push(disposableCommandProofHtmlWithJustRight);

	// ======================================================
	// Markdown file (convert to HTML first)
	// ======================================================

	const disposableCommandProfMdWithJustRight = vscode.commands.registerCommand('proof-with-just-right.proofMdWithJustRight', () => {
		const activeEditor = vscode.window.activeTextEditor;
		if (!activeEditor) {
			vscode.window.showErrorMessage('No active editor found.');
			return;
		}

		const markdownPdfExtension = vscode.extensions.getExtension('yzane.markdown-pdf');

		const extensionIsActive = markdownPdfExtension?.isActive;
		if (extensionIsActive === null) {
			vscode.window.showErrorMessage('Markdown PDF extension is not installed.');
			return;
		}

		if (!extensionIsActive) {
			vscode.window.showErrorMessage('Markdown PDF extension is not active.');
			return;
		}

		const fileName = activeEditor.document.fileName;
		if (!fileName) {
			vscode.window.showErrorMessage('No file name found. Please save file before proofing.');
			return;
		}

		vscode.commands.executeCommand('extension.markdown-pdf.html', {}).then(() => {
			const htmlFileName = fileName.replace(/\.md$/i, '.html');
			processHtml(htmlFileName);
		});
	});
	context.subscriptions.push(disposableCommandProfMdWithJustRight);
}

export function deactivate() {}
