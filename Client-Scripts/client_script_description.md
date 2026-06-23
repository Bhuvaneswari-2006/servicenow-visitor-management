# Visitor Check-In Auto Timestamp Script

## Purpose

This Client Script automatically records the visitor's check-in time when the visitor status changes to "Checked In".

## Type

onChange Client Script

## Logic

1. Monitor changes to the Status field.
2. When the status is updated to "Checked In":

   * Capture the current date and time.
   * Populate the Check-In Time field automatically.

## Benefits

* Eliminates manual entry of check-in times.
* Ensures accurate visitor tracking.
* Reduces user errors.
* Improves data consistency.

## Technologies Used

* ServiceNow Client Scripts
* JavaScript
* Form Field Manipulation
