================================================================
       PERSONAL CV / PORTFOLIO WEBSITE - README FILE
       Student: Rand Dilman
       Student ID: QIU23-0441
       Course: ICT600 - Web Technology and Application
================================================================

----------------------------------------------------------------
WHAT IS THIS PROJECT?
----------------------------------------------------------------
This is my personal CV and Portfolio website. I built it using
only HTML, CSS, and JavaScript. No libraries or frameworks were
used. The website shows my personal information, education,
skills, projects, experience, and contact details.

----------------------------------------------------------------
FILES IN THIS PROJECT
----------------------------------------------------------------
1. index.html  --> The main HTML page. All sections are in here.
2. style.css   --> All the styling and colors for the website.
3. script.js   --> JavaScript code that makes things interactive.
4. images/     --> A folder that contains my profile picture.
5. README.txt  --> This file. Explains the whole project.

----------------------------------------------------------------
HOW TO OPEN THE WEBSITE
----------------------------------------------------------------
1. Open the folder
2. Double click on index.html
3. The website will open in your browser automatically
OR
1. Open the folder in VS Code
2. Right click on index.html
3. Click "Open with Live Server"

----------------------------------------------------------------
SECTIONS IN THE WEBSITE (in order)
----------------------------------------------------------------

1. HEADER
   - Shows my name and my title (IT Student)
   - Has a navigation bar with links to each section
   - When you click a link it scrolls to that section

2. ABOUT ME (id="about")
   - Has my profile picture
   - Has a short paragraph about who I am
   - Uses Flexbox layout to put the image and text side by side

3. EDUCATION (id="education")
   - Shows my school history in a table
   - The table has 4 columns: Degree, School, Year, Grade
   - Uses proper HTML table tags: thead, tbody, tr, th, td

4. SKILLS (id="skills")
   - Shows 8 skills in a grid layout
   - 4 technical skills: HTML, CSS, JavaScript, Python
   - 4 soft skills: Microsoft Word, Excel, Problem Solving, Teamwork
   - Uses CSS Grid with 4 columns

5. PROJECTS (id="projects")
   - Shows 4 projects I made as cards
   - Each card has a title and description
   - Uses CSS Grid with 2 columns
   - Projects: Calculator App, To Do List, Weather Page, Quiz Game

6. EXPERIENCE (id="experience")
   - Shows my work and volunteer history in a table
   - The table has 4 columns: Job Title, Company, Year, Description
   - Has 2 rows: IT Intern and Volunteer work

7. CONTACT (id="contact")
   - Shows my email address with a mailto link
   - Shows links to my LinkedIn and GitHub pages
   - Has a contact form with Name, Email, and Message fields
   - The form is validated using JavaScript

8. FOOTER
   - Shows copyright text
   - Has quick links to About, Skills, and Contact sections

----------------------------------------------------------------
TECHNICAL FEATURES USED
----------------------------------------------------------------

HTML5 FEATURES:
- Proper DOCTYPE declaration at the top
- Semantic tags used: header, nav, main, section, footer
- Two HTML tables with thead, tbody, tr, th, td
- Forms with input, textarea, and button elements
- Anchor links both internal (#about) and external (mailto:)
- Meta viewport tag for responsive design
- Images with alt text

CSS FEATURES:
- External stylesheet (style.css) linked in the HTML
- CSS Flexbox used in: navigation bar, about section
  (display: flex, justify-content, align-items, gap, flex-wrap)
- CSS Grid used in: skills section, projects section
  (display: grid, grid-template-columns, gap)
- Hover effects on: nav links, skill cards, project cards, tables
- Media query 1 (max-width: 768px) for tablet screens
  - Skills grid changes from 4 columns to 2 columns
  - Projects grid changes from 2 columns to 1 column
  - About section stacks vertically
- Media query 2 (max-width: 480px) for mobile phones
  - Header font size gets smaller
  - Navigation stacks vertically
  - Table font size gets smaller
- Colors: dark blue (#2c3e50), blue (#3498db), green (#1abc9c)
- Relative units used: em, rem, %

JAVASCRIPT FEATURES:
- Feature 1: Scroll to Top Button
  - Uses window.onscroll to detect scrolling
  - When user scrolls more than 200px the button appears
  - When user clicks the button page scrolls back to top smoothly
  - Uses document.getElementById and style.display

- Feature 2: Contact Form Validation
  - Checks if Name field is empty - shows red error message
  - Checks if Email field is empty - shows red error message
  - Checks if Message field is empty - shows red error message
  - If all fields are filled - shows green success message
  - Clears the form after successful submission
  - Uses getElementById, .value, .textContent, .style.color

----------------------------------------------------------------
WHAT REQUIREMENTS ARE MET
----------------------------------------------------------------
[x] HTML5 semantic tags (header, nav, main, section, footer)
[x] At least one HTML table (I have two tables)
[x] CSS Flexbox for layout (nav bar and about section)
[x] CSS Grid for layout (skills and projects sections)
[x] At least 3 anchor links (nav links, email, LinkedIn, GitHub)
[x] Fully responsive with media queries (480px and 768px)
[x] Viewport meta tag included
[x] At least 2 JavaScript features (scroll button + form check)
[x] External CSS file (style.css)
[x] External JS file (script.js)
[x] All 7 required sections present
[x] No libraries or frameworks used
[x] No Bootstrap, jQuery, React, or similar tools

----------------------------------------------------------------
BROWSER TESTED ON
----------------------------------------------------------------
- Google Chrome
- Mozilla Firefox

================================================================
END OF README
================================================================
