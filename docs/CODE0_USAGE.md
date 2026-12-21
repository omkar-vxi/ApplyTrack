# Code0 AI-Assisted Development Experience

## Overview

Code0 was used as an AI-assisted development tool within Visual Studio Code during the development of ApplyTrack.

The objective was to accelerate development while independently reviewing the implementation, identifying errors, and verifying application functionality.

## Activity 1: MERN Project Initialization

**Objective:** Establish a structured and maintainable full-stack project.

**How Code0 helped:** Generated the React and Express project foundation, configured dependencies, created modular directories, and implemented the backend health endpoint.

**Independent verification:** Checked the project directory using PowerShell, verified the frontend and backend package.json files, and launched the frontend locally.

**Outcome:** Established the initial MERN application foundation.

## Activity 2: Workspace and Repository Troubleshooting

**Objective:** Resolve an issue where generated files were not appearing in the intended project directory.

**How Code0 helped:** Inspected the repository and workspace configuration and identified that the earlier scaffold was not present in the intended ApplyTrack workspace.

**Independent verification:** Used Git and PowerShell commands to verify the current directory, repository configuration, branch, and physical project files.

**Outcome:** The project foundation was created in the correct ApplyTrack workspace.

## Activity 3: Full-Stack Application Development

**Objective:** Develop the core job application management functionality.

**How Code0 helped:** Assisted with implementing the application data model, backend functionality, dashboard components, application forms, statistics cards, and status visualization.

**Independent verification:** Checked the generated component and model files, started the frontend and backend, and verified that the dashboard rendered in the browser.

**Outcome:** The original placeholder interface was replaced with a functional application dashboard.

## Activity 4: Application Integration and Debugging

**Objective:** Identify and resolve issues preventing the frontend from accessing application data.

**How Code0 helped:** Provided the generated application architecture and assisted with investigating implementation and workspace issues during integration.

**Independent verification:** Manually corrected the backend entry-point configuration, investigated the port conflict, checked MongoDB network access, and executed a standalone Mongoose connection test. The test identified a database authentication failure.

**Outcome:** After correcting the database credentials, the dashboard successfully displayed an application record and updated statistics.

## Activity 5: Final Development Review

**Objective:** Review the project before technical assessment submission.

**How Code0 helped:** Inspected the final-assessment branch and identified that it contained the baseline project rather than the full-stack implementation.

**Independent verification:** Git branch inspection and verification of the implementation files are required before final submission.

**Outcome:** A branch integration issue was identified. Code0 stopped the review rather than modifying or testing the incorrect baseline. Final testing results are recorded separately after verification.

## Reflection

Code0 accelerated project scaffolding and implementation. However, independent verification remained essential because generated plans, workspace configuration, dependency issues, and database authentication required manual investigation.

This experience improved my understanding of MERN architecture, REST API integration, Git workflows, environment configuration, and application debugging.