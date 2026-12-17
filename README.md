# Problem

In some hospital facilities there is an issue of miscommunication between the hospital restaurant and the patients that are currently being taken care of in the hospital facilities, an example could be a patient can order food and the restaurant management confuses his/her command with another patient in the same room in other room

And tracing back and knowing if who made the mistake between the patient and the restaurant staff becomes tedious and hard because they use paper for recording orders and papers may be damaged or have unclear information due to bad hand-writing or inadequate data structure.

## Objectives of the system

The system will help in eliminating that poor records storage and management by providing robust and effecient online and update data storage and structure

Not only that it will be easy to track who ordered what at which time and in which room so they won't be the confusion of confusing who a given command belongs to.

### Non-functional and Functional Requirements

| Functional Requirements                                    | Non-Functional Requirements                     |
| ---------------------------------------------------------- | ----------------------------------------------- |
| A patient must be able to place an order.                  | The system must respond in under 3 seconds.     |
| Restaurant staff must be able to view orders.              | The system must be available 24/7.              |
| A patient must be able to track their order.               | The system must support 3,000 concurrent users. |
| Restaurant staff must be able to view patient information. | The system must provide accurate information.   |

# Database design and implementation

Since this is a small exercise I have used 4 tables that will allow me for demonstrating my main idea these are :

- **Rooms**: The schema will be sued to track the room in which the patient is located in
- **Patients**: The schema for holding current available patient in the hospital with their respective rooms
- **Orders**: The schema will track the orders we currently have
- **Available Food**: The schema to keep track of the available foods

## ERD diagram

![ERD Diagram](src/flowchart_212b3014-6dbf-4e56-9d8e-d64dd94e380a_ihbwn0jizn9r.png)
