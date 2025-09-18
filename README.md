## Overview

The Admin Matrimony repository is an Angular-based web application designed as an admin panel for managing the backend operations of a matrimony platform. It provides tools for administrators to manage user profiles, transactions, feedback, and platform settings.

## Application URLs

Production URL: https://admin.indiaweddings.in/login

Development URL: https://admindev.indiaweddings.in/login

## Branching Strategy

Main (Production): prod

Staging (Development): dev

## Features

#### User Management:

Approve, reject, block, or delete user profiles.

View and manage user activity.

#### Payments and Memberships:

Configure payment plans and memberships.

Monitor earnings and handle payouts.

#### Feedback and Support:

Manage feedback and support tickets.

Moderate user inquiries.

#### Content and Promotions:

Handle success stories and promotional campaigns.

Create and manage discount coupons.

#### Reporting and Analytics:

Generate reports for operations, transactions, and user activity.

## Directory Structure

ChaitanyaKriya-admin-matrimony/
├── src/
│   ├── assets/                  # Static assets like images and stylesheets.
│   ├── environment/             # Environment-specific configurations.
│   ├── app/                     # Application source code.
│   │   ├── core/                # Core services and constants.
│   │   ├── dashboard/           # Main dashboard modules and components.
│   │   ├── dialogs/             # Reusable dialog components.
│   │   ├── login/               # Login and authentication.
│   │   ├── common/              # Shared components (header, footer, etc.).
│   │   ├── app.component.*      # Root component files.
│   └── styles.scss              # Global styles.
├── angular.json                 # Angular CLI configuration.
├── tsconfig.json                # TypeScript configuration.
├── package.json                 # Node.js dependencies.
└── README.md                    # Documentation.

## Environment Configuration

The application uses environment-specific configuration files:

environment.ts: Local development settings.

environment.dev.ts: Staging settings.

environment.prod.ts: Production settings.

## Development Guidelines

Prerequisites

Node.js (>= 14.x)

Angular CLI (>= 12.x)

Setup

## Clone the repository:

git clone (https://github.com/ChaitanyaKriya/admin-matrimony)

Navigate to the project directory:

cd ChaitanyaKriya-admin-matrimony

## Install dependencies:

npm install

## Start the development server:

ng serve

The application will be available at http://localhost:4200.

Branching Workflow

## Development:

Work on the stage branch for all staging or feature updates.

## Production:

Merge stable changes to the main branch for deployment.


## Deployment

#### Staging Deployment

Branch: dev

URL: https://admindev.indiaweddings.in/login

#### Production Deployment

Branch: prod

URL: https://admin.indiaweddings.in/login

## Support

For any issues or queries, please contact the development team or raise a ticket in the project's issue tracker.