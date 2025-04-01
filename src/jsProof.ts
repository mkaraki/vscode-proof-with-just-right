import * as vscode from 'vscode';
import * as cp from 'child_process';

const processDefault = (filePath: string, options: Array<string>) => {
	const config = vscode.workspace.getConfiguration('proof-with-just-right');
	const proofWithJustRightPath = config.get<string>('justRightPath');
	if (!proofWithJustRightPath || proofWithJustRightPath === '') {
		vscode.window.showErrorMessage('Just Right path is not set in settings.');
		return;
	}

	let args = ['/NOLOGO'];
	for (const option of options) {
		args.push(option);
	}
	args.push('"' + filePath + '"');

	cp.exec(`"${proofWithJustRightPath}" ${args.join(' ')}`, (error) => {
		if (error) {
			vscode.window.showErrorMessage(`Error executing Just Right: ${error.message}`);
			return;
		}
	});
};

const processHtml = (htmlPath: string) => {
	const args = ['/HTML'];
	processDefault(htmlPath, args);
};

export {
    processDefault,
    processHtml,
};