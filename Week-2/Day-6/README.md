# Daily Work Report – Frappe Framework
**Date:** 22 December 2026

## 1. Understanding Frappe Framework

Today, I studied the fundamentals of the Frappe Framework and understood how it works.

- Learned what Frappe Framework is and why it is used.
- Understood that Frappe is a Python-based, full-stack web application framework.
- Learned how Frappe helps developers build web applications using predefined features and structures.
- Understood the difference between Frappe Framework, Frappe Bench, Desk and Site.

### Difference Between Frappe and Bench

- **Frappe Framework:** Provides the main functionality and tools required to develop web applications.
- **Frappe Bench:** A command-line tool used to manage Frappe environments, applications and sites.

## 2. Understanding Frappe Architecture

Studied the basic working architecture of Frappe and how different components communicate.

- Understood the request and response process.
- Learned how a user request reaches the Frappe application.
- Understood how the backend processes requests and communicates with the database.
- Learned the basic role of Python, MariaDB and Redis in the Frappe environment.

### Main Components

- **Python:** Handles backend logic and application functionality.
- **MariaDB:** Stores application data.
- **Redis:** Used for caching and background job queues.
- **Web Server:** Handles incoming application requests.
- **Worker:** Processes background jobs.
- **Scheduler:** Handles scheduled tasks.
- **Socket.IO:** Supports real-time communication.

## 3. Understanding Frappe Desk

Studied the Frappe Desk interface and its main features.

- Learned what Frappe Desk is.
- Understood how users interact with the application through Desk.
- Studied the Workspace and its purpose.
- Learned about the Sidebar and Awesome Bar.
- Understood List View and Form View.
- Studied notifications and user profile options.
- Explored the purpose of different workspace sections such as User, Website, Tools, Integration and Build.

## 4. Understanding DocTypes and Documents

Studied one of the most important concepts in Frappe: DocTypes.

- Learned what a DocType is.
- Understood how DocTypes define the structure of data.
- Learned the difference between a DocType and a Document.
- Studied how fields are added to a DocType.
- Understood how documents store individual records.

### Common Field Types

- Data
- Int
- Float
- Currency
- Date
- Datetime
- Check
- Select
- Link
- Attach

Also understood how different field types are used to store different kinds of information.

## 5. Understanding Apps and Modules

Studied how applications and modules are organized in Frappe.

- Understood what an App is.
- Learned what a Module is.
- Understood how multiple modules can exist inside an application.
- Learned how DocTypes are organized within modules.
- Studied the relationship between Apps, Modules and DocTypes.

## 6. Roles and Permissions

Learned the basic concepts of user access management in Frappe.

- Understood what Roles are.
- Learned how permissions control user access.
- Studied the difference between Authentication and Authorization.
- Understood how different users can have different access levels.
- Learned the importance of permissions for application security.

## 7. Reports and Workflows

Studied some important features used in Frappe applications.

### Reports
- Learned what reports are used for.
- Understood how reports help users view and analyze application data.

### Workflows
- Learned what a workflow is.
- Understood how workflows manage document approval processes.
- Studied how documents can move through different workflow states.

## 8. Client Scripts and Server Scripts

Studied the basic purpose of scripts in Frappe.

- **Client Script:** Used to customize behaviour on the client side, generally through JavaScript.
- **Server Script:** Used to execute supported logic on the server side.

Understood that scripts help customize application functionality according to business requirements.

## 9. APIs and Webhooks

Learned the basic concepts of API integration in Frappe.

- Understood what an API is.
- Learned how APIs allow different applications to communicate.
- Studied the basic purpose of webhooks.
- Understood how webhooks can send information to external systems when particular events occur.

## 10. Understanding Frappe Bench Folder Structure

Studied the basic folder structure of the Frappe Bench directory.

Project location:

`~/frappe/frappe-bench`

Important folders and files:

- **apps:** Contains the Frappe Framework and other installed applications.
- **sites:** Contains site-specific configuration and data-related files.
- **config:** Contains Bench configuration files.
- **logs:** Stores application and service logs.
- **env:** Contains the Python virtual environment.
- **Procfile:** Defines the development processes started by Bench.

Also understood the difference between site-specific configuration and common Bench configuration.

## 11. Understanding Important Bench Commands

Studied the purpose and usage of important Frappe Bench commands.

| Command | Purpose |
|---|---|
| `bench version` | Checks installed Bench and application versions. |
| `bench --help` | Displays available Bench commands. |
| `bench list-sites` | Lists available sites. |
| `bench new-site site1.localhost` | Creates a new Frappe site. |
| `bench start` | Starts the development environment. |
| `bench get-app` | Downloads an application into the Bench. |
| `bench install-app` | Installs an application on a particular site. |
| `bench migrate` | Applies database schema changes and patches. |
| `bench build` | Builds application assets. |
| `bench backup` | Creates a site backup. |
| `bench clear-cache` | Clears the site's cache. |

Also understood the difference between `bench get-app` and `bench install-app`.

## 12. Understanding the Development Environment

Reviewed the purpose of the tools required for the Frappe development environment.

- Ubuntu through WSL2 provides the Linux environment on Windows.
- Python is used for backend development.
- MariaDB is used as the database.
- Redis supports caching and background jobs.
- Frappe Bench manages the development environment.

Understood that `bench start` runs the configured development processes required to work with the Frappe application.

## 13. Project Environment Details

The following are the details of my existing development environment:

| Component | Installed Version / Details |
|---|---|
| Framework | Frappe v15.131.1 |
| Operating System | Ubuntu 24.04 (WSL2) |
| Python | 3.12.3 |
| Database | MariaDB 10.11.14 |
| Redis | 7.0.15 |
| Bench CLI | 5.32.0 |
| Project Directory | `~/frappe/frappe-bench` |

## 14. Review and Learning

Today, I also reviewed important concepts that can be asked during an internship review.

Topics covered:

1. What is Frappe Framework?
2. What is Frappe Bench?
3. Difference between Framework and Bench.
4. What is Frappe Desk?
5. What is a DocType?
6. Difference between DocType and Document.
7. What is an App and Module?
8. What are Roles and Permissions?
9. What is the purpose of MariaDB?
10. What is the purpose of Redis?
11. What is the purpose of a Worker?
12. What happens when we run `bench start`?
13. Difference between `bench get-app` and `bench install-app`.
14. What is the purpose of the `sites` folder?

## 15. Current Progress

Today, the main focus was understanding the Frappe Framework, its architecture, important concepts, project folder structure and commonly used Bench commands.

I also prepared an updated understanding of my existing development environment and reviewed the topics required for a basic Frappe internship review.

