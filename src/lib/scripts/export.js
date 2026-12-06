import { renderedMD } from '#lib/scripts/rendered-md.js';
import { templates } from '#lib/scripts/templates.js';

/**
 * Generates raw Markdown for all sections in the active template.
 * @param {number} templateIndex
 * @param {Record<number, unknown[]>} sectionsData
 * @returns {string}
 */
export function generateMarkdown(templateIndex, sectionsData) {
	const currentTemplate = templates[templateIndex];
	if (!currentTemplate?.sections) return '';

	return currentTemplate.sections
		.map((section, i) => renderedMD(section.render, sectionsData[i] ?? []))
		.filter(Boolean)
		.join('\n\n');
}
