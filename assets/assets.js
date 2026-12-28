import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import node from './node.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo-dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile_img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_white from './menu-white.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    node,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    arrow_icon,
    arrow_icon_dark,
    menu_white,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const workData = [
    {
        title: 'DEMO.crazy',
        date: 'September 2025',
        url: 'https://news-app-pink-three-77.vercel.app/',
        stack: 'Next.js · FastAPI · MongoDB · Gemini',
        description: 'Readers can search and filter stories or personalize their feed by topic. A background pipeline collects articles from four Indian news sources. I used Gemini embeddings to group related articles into a single summary and MongoDB vector search to estimate bias.',
    },
    {
        title: 'CraftMind.ai',
        date: 'July 2025',
        url: 'https://craft-mind-ai.vercel.app/',
        stack: 'React.js · Express.js · PostgreSQL · Cloudinary',
        description: 'I built six AI tools with Groq, ClipDrop and Cloudinary for writing articles, generating images, removing backgrounds and objects, and analyzing PDF résumés. Users sign in with Clerk and can revisit their work from a dashboard.',
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Web design', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
    { icon: assets.graphics_icon, title: 'Graphics design', description: 'Creative design solutions to enhance visual communication...', link: '' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'C++, Python, JavaScript, SQL' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Web & databases', description: 'HTML, CSS, React.js, Next.js, Node.js, Express.js, FastAPI, REST APIs, MongoDB, MySQL' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'CS fundamentals', description: 'Data structures and algorithms, OOP, DBMS, computer networks, operating systems' }
];

export const toolsData = [
    { name: 'Visual Studio Code', icon: assets.vscode },
    { name: 'Node.js', icon: assets.node },
    { name: 'MongoDB', icon: assets.mongodb },
    { name: 'Figma', icon: assets.figma },
    { name: 'GitHub', icon: assets.git },
];
