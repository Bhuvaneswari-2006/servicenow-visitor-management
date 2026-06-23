# Visitor Check-In Notification Flow

## Purpose

This flow automates employee notifications when a visitor arrives at the office.

## Trigger

The flow is triggered when a record in the **u_visitor_log** table is updated and the **Status** field changes to **Checked In**.

## Flow Logic

1. Monitor visitor records for updates.
2. Check whether the Status field changes to **Checked In**.
3. Retrieve visitor and employee details.
4. Send an email notification to the assigned employee/host.

## Email Notification

The employee receives an email informing them that their visitor has arrived.

Example message:

"Your visitor has arrived. Please meet them at the reception area."

## Benefits

* Reduces manual communication.
* Provides instant visitor arrival notifications.
* Improves visitor management efficiency.
* Ensures hosts are informed promptly.

## Technologies Used

* ServiceNow Flow Designer
* Email Notifications
* Custom Visitor Log Table (u_visitor_log)
