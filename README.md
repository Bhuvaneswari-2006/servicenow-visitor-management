# Visitor Management System

## Overview

The Visitor Management System is a custom ServiceNow application developed to manage office visitors and automate host notifications.

## Features

### Visitor Registration

* Stores visitor information in a custom table (`u_visitor_log`).
* Maintains visitor records and visit status.

### Automated Check-In Tracking

* An onChange Client Script automatically populates the Check-In Time field when the visitor status changes to **Checked In**.

### Employee Notification

* A Flow Designer flow monitors visitor records.
* When a visitor's status changes to **Checked In**, an email notification is automatically sent to the assigned employee/host informing them that their visitor has arrived.

### Visitor Status Management

* Supports visitor check-in and check-out tracking.
* Maintains current visitor status.

## Technologies Used

* ServiceNow
* Custom Tables
* Client Scripts
* Flow Designer
* Email Notifications
* JavaScript

## Database Table

| Table Label | Table Name    |
| ----------- | ------------- |
| Visitor Log | u_visitor_log |

## Automation

### Client Script

Automatically sets the Check-In Time when Status = Checked In.

### Flow Designer

Trigger:

* Record updated
* Status changes to Checked In

Action:

* Send email notification to assigned employee

## Screenshots

Refer to the Screenshots folder for:

* Table Structure
* Table Fields
* Visitor Form
* Visitor Records
* Flow Overview
* Flow Trigger
* Flow Action
* Client Script

## Learning Outcomes

Through this project, I gained experience in:

* Custom table creation
* Form configuration
* Client-side scripting
* Flow Designer automation
* Email notifications
* ServiceNow application development

## Author

Bhuvaneswari Anipeddi
