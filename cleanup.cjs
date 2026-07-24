const fs = require('fs');
const path = require('path');

const publicSiteDir = path.join(__dirname, 'public', 'site');
const indexHtmlPath = path.join(publicSiteDir, 'index.html');
const projectsHtmlPath = path.join(publicSiteDir, 'projects.html');
const silverlynxHtmlPath = path.join(publicSiteDir, 'projects', 'silverlynx-technologies.html');
const templateHtmlPath = path.join(publicSiteDir, 'project-template.html');

console.log('Cleaning index.html...');
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
// Find <div class="framer-1mebosk" id="projects"> and remove everything inside it up to the end of the div
const indexProjectsStart = indexHtml.indexOf('<div class="framer-1mebosk" id="projects">');
if (indexProjectsStart !== -1) {
    const afterProjectsStart = indexHtml.substring(indexProjectsStart + '<div class="framer-1mebosk" id="projects">'.length);
    // Find the end of this div block. It's followed by </section> or </div></div></section>
    // A safe hack is to just split at `<div class="framer-1mebosk" id="projects">` and `<section class="framer-8a5mhl"`
    // Or we can just use simple regex if it's all on one line. Framer HTML is usually deeply minified.
    // Let's find the string that follows the projects.
    const endMatch = afterProjectsStart.match(/<\/div>\s*<\/main>/); 
    if (endMatch) {
       console.log('Found end of projects block in index.html');
       const endIdx = indexProjectsStart + '<div class="framer-1mebosk" id="projects">'.length + endMatch.index;
       indexHtml = indexHtml.substring(0, indexProjectsStart + '<div class="framer-1mebosk" id="projects">'.length) + indexHtml.substring(endIdx);
       fs.writeFileSync(indexHtmlPath, indexHtml);
    } else {
        // Just look for the start of the next section
        const endSectionMatch = afterProjectsStart.match(/<section class="framer-/);
        if (endSectionMatch) {
            const endIdx = indexProjectsStart + '<div class="framer-1mebosk" id="projects">'.length + endSectionMatch.index;
            // Need to close the div correctly. We'll close the framer-1mebosk div and the main container
            indexHtml = indexHtml.substring(0, indexProjectsStart + '<div class="framer-1mebosk" id="projects">'.length) + '</div></div></main>' + indexHtml.substring(endIdx);
            fs.writeFileSync(indexHtmlPath, indexHtml);
            console.log('Successfully cleaned index.html');
        }
    }
}

console.log('Cleaning projects.html...');
let projectsHtml = fs.readFileSync(projectsHtmlPath, 'utf8');
const projectsStart = projectsHtml.indexOf('<div class="framer-1gpzu8k">');
if (projectsStart !== -1) {
    const afterProjectsStart = projectsHtml.substring(projectsStart + '<div class="framer-1gpzu8k">'.length);
    // The next thing is probably </div></div></main>
    const endMatch = afterProjectsStart.indexOf('</div></div></main>');
    if (endMatch !== -1) {
        projectsHtml = projectsHtml.substring(0, projectsStart + '<div class="framer-1gpzu8k">'.length) + projectsHtml.substring(projectsStart + '<div class="framer-1gpzu8k">'.length + endMatch);
        fs.writeFileSync(projectsHtmlPath, projectsHtml);
        console.log('Successfully cleaned projects.html');
    }
}

console.log('Creating project-template.html...');
if (fs.existsSync(silverlynxHtmlPath)) {
    fs.copyFileSync(silverlynxHtmlPath, templateHtmlPath);
    console.log('Created project-template.html. We will not strip it manually here since the portal overwrites the text anyway, but it is now decoupled from "silverlynx".');
} else {
    console.log('silverlynx-technologies.html not found, cannot copy to template.');
}
