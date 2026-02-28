# Final Dashboard: Report

## **Overview**
We worked on the discord clone for our project. Our project is web-based and follows many similarities of discord. Such as having multiple users and multiple servers etc. There is a button to alter themes between light and dark. The program incorporates A navigation sidebar for multiple servers and a server sidebar for individual servers to showcases the members in them, different server commands/ settings as well as text channels. Users can upload images thanks to the uploadThing API integration and the images can be used for profile pictures as well as server images. It has a chat component inside servers for users to chat with each other as well as an emoji bar similar to the one discord uses. Our team was very small, comprising of Aakash Tirthdas (19000413), Atahar Imtiaz (23243538) and Henry Pak(71114029). Everything is merged back to the main branch.

---

### 📷 Video Link
https://drive.google.com/file/d/16CE0BKV0c46thYkS3bJSpqhYIqrGT-e3/view?usp=sharing
---
### 📈 Progress Graph
![image](https://github.com/user-attachments/assets/ff8da699-a1fa-48cb-9f77-7f60b4b08250)

![image](https://github.com/user-attachments/assets/8b287fde-d32f-4fdd-ae65-97f44a087899)



---

## ✅ **Tasks Done and By Who**
---

### 👨‍💻 **Henry's Contributions**
    - Tailwind and CSS configuration.
    - Installed and configured Prisma for database interaction.
    - Defined schema (`users`, `servers`, `messages`).
    - Created `docker-compose.yml` for Next.js app and MySQL database.
    - implementation for the initial profile and initial UI components
    - added test cases for initial profile
    - maintained errors in the file structure under dev branch
    - Added test and implementation for Initial Modal UI
    - Fixed bugs introduced from dependency issues with clerk library
    - Fixed bugs with upload file feature which its dependency issues
    - Implementing the rest part of the Prisma Schema (In progress)
    - Regression Testing with clerk library
    - Implemented and tested chat feature
        - send, delete, edit text message
        - send, delete, edit emoji message
---

### 👨‍💻 **Atahar's Contributions**
    - Connected uploadthing API to app
    - Implemented the file upload feature 
    - Implemented Sever Creation API
    - Implemented Navigation sidebar
    - Implemented Server Sidebar
    - Implemented Search Server Modal including Create, Leave and Delete feature
    - Implemented Themes: Light, Dark, System 
    - implemented conversations
    

---

### 👨‍💻 **Aakash's Contributions**
    - created server invitations feature
    - created server settings feature
    - created manage members feature 
        - change member role
        - kick member
    - created channel creation feature
    - implemented the server channel display 
        - displays members in specific channel
    - added edit channel feature
        - change channel name
        - delete channel
    -  linked the channel page to be displayed when clicked
    - when server opened either redirect to channel page or sign in page
    - configured socket.io to prepare from messaging
    - debugged a docker issue
    - debugged UI issue for css to display properly
    - helped debug leave/delete server (minimal)
    - helped debug conversation setup (minimal)
    - initiated debugging for the testing babel issue
---

## 🧪 **Tests in Place and In Progress**

### ✅ **Completed Tests**
- sign in
- sign up
- sign out
- theme toggle button
- initial modal
- initial profile
- integration testing
- testing on navigation sidebar
- testing on server sidebar
- server settings -> edit server name
- server addition feature
- channel settings -> edit channel name, delete channel
- Manage Members -> change member role(only if current user role is moderator or admin), kick member
- create channel
- list all channels
- delete/leave server (admin only ofr delete)
- channel header display
- conversation between 2 members
- server chat
- emoji button
- edit/delete chat messages


#### non-functional requirements tested
- Compatibility: The application must be compatible with major web browsers, including Google Chrome, Opera, Microsoft Edge, and Firefox.
- Security: All communications will utilize HTTPS for secure data transmission.
- Concurrency: The system should support up to 10 simultaneous users without performance degradation for now.
- Scalability The system should be able to handle increasing loads and growth in users and data in the future.
- Performance: The system should maintain a maximum response delay of 5 seconds for messages.


---

## 📝 **Notes**
Any tests that could not be solved due to a Babel and SWC was checked manually due to a lack of time. 
We took inspiration from a YouTube video for our project and added our own parts, linked in references.
ChatGPT 4o and Gemeni were used throughout the project for help in coding and debugging.

## **References**
- https://jestjs.io/docs/getting-started#using-typescript
- https://react.dev/learn
- https://www.youtube.com/watch?v=AS79oJ3Fcf0
- https://youtu.be/ZbX4Ok9YX94?si=VuxgThLNufeFmkM7
- https://nextjs.org/learn
- https://www.youtube.com/watch?v=TPACABQTHvM
- https://ui.shadcn.com
- https://uploadthing.com




## ⚠️ **What Could have been better**
- Fix the Babel issue to write code for the remaining tests instead of manually checking them.
- Improved task distribution according to task similarity.
- Testing directly after feature finished even though we were getting stuck.
- Early project bottleneck focus.
---

## 🎉 **What Went Well**
- Good Communication within group members
- Good branching practice was present
- Docker utilization
- CI/ git action utilization
- Working final app/submission]
- Good debugging practice was in place

---


## General Development overview:
### Feature checklist

- [ ] User Authentication
    - [x] Allow users to sign up for an account.
    - [x] Provide login and logout functionalities.
    - [ ] Display active user status.


- [ ] Friend Management
        - Facilitate adding and removing friends.
        - Enable searching for friends by username.
        - Create direct messaging channels for private communication. (started set up)
        -  Messaging System

- [x] Support sending and receiving messages in text channels.
        - Allow for message editing and deletion.
        - Adding reactions to messages (emojis)
        - Allowing attaching files
        - Allow for adding images in channels

- [x] Server Management
    - [x] Enable users to create new servers.
    - [x] Allow users to delete their servers when no longer needed.
    - [x] Change server name
    - [x] Provide functionality for inviting users to servers via shareable links.
    - [x] Allow users to remove other users from their servers.
    - [x] Enable users to rename their servers  as desired.
    - [ ] Transfer Ownership to another person in the server(optional)

- [x] Channel Management
    - [x] Enable server owner to create channels
    - [x] Enable server owner to delete channels
    - [x] Change channel name

    note the bottom 2 were not complete as we gave users access to all channels within a server
    - [ ] Invite server users to a channel
    - [ ] Allow removing users from a channel

Our initial functional requirements sufficiently captured a good portion of the project. However we were to ambitious and tried to do too much leading us to not touch on friend management at all. 

---

### Architecture
- clerk-> used for authentication
- front-end
    - Next.js -> typescript pages to display the several modals
    - socket.io -> used for real time communication/messaging on the client side
- back-end
    - Next.js -> typescript API routes (handle user requests and connected to prisma)
    - socket.io -> handles the real time communication
- database 
    - Prisma ORM(Database management)
    - MySQL -> for the database 

Everything above is within docker -> launch database on docker
For a more in-depth architecture overview view the file architecture_diagram_description
![image](https://github.com/user-attachments/assets/c07b1ed9-d202-4a68-9681-06d869757781)

---

### Patterns
- Mediator -> Used for the channel messaging function within a server between users
- Abstract Factory -> The use of interfaces throughout the code so that related classes can be used without being specified
- Iterators -> When listing the channel names within a server
- Observer -> Used in channels to update chats with new messages
- Decorator -> Using typescript allows this as all frontend styling is done in this manner  
- Singelton -> server can only be hosted at one location at a time.

 ---
### Review
The initial checklist is what was displayed above. However, during the early stages of development we decided not to touch on friend management at all.
Excluding that we could not complete 4 features which we decided to drop within the last week of development.

---

## CI/CD:
### Testing

We had CI/CD to run all unit tests in the '__ tests __' folder. 
This was automated such that every time a branch was merged into dev and dev was pull the tests were run.
We ran regression testing with each new feature added through the CI and manually.
We did integration testing.

What we would do different would be to immediately write the test after writing the feature. We did not do this because of our bad planning at the start which lead to dependent components needed for the test to be implemented and a strict deadline leading to postponing it for later allowing it to become an issue. Essentially spend more time testing.


### Branching
Initially we started with nested branching in the project, this was mainly done in the authentication branch. 
After TA advise, we stuck to 1 level of sub branch from the dev branch. This was very successful throughout the project. This is also the aspect of the project we did best in. There were a few cases where branch was nearly accidently merged into the wrong branch but with good review and checks it was avoided. The code review was also done with frequent minor mistakes pointed out which was either fixed by the branch merger or the bug finder. Overall branching was a good success and a branch was created for all individual features.

### Docker
How would your project be deployed?  Is it docker ready and tested?  Provide a brief description of the level of dockerization you have implemented and what would be required to deploy.

The project has been fully Dockerized, with separate containers for the MySQL database and the Next.js application. The MySQL container is configured with persistent storage and environment variables for secure access, while the Next.js app uses a multi-stage Dockerfile for optimized builds. To deploy, Docker images for both MySQL and the Next.js app need to be built, and a docker-compose.yml file can be used for orchestration if desired. Environment variables must be set for proper configuration, such as database connection details, and the project can be deployed to any platform that supports Docker containers, like AWS or DigitalOcean.

## Reflections
Reflections (the text in bold is the questions we are answering):

**How did your project management work for the team?  What was the hardest thing and what would you do the same/differently the next time you plan to complete a project like this?**

Although our average communication was good, our project was extremely sequence based, this caused us to often find ourselves waiting for portions of code that the other group members were responsible for. We would say that the work was fairly divided. 

Next time in a project like this we would better distribute tasks that were dealing with similar parts as we only started to do this towards the end. We would also better prioritise the tasks so that progress can be made smoothly without having to wait for certain parts to be completed.


**Do you feel that your initial requirements were sufficiently detailed for this project?  Which requirements did you miss or overlook?**

We believe that the detail of the initial requirements were sufficient, but we were to ambitious with the amount of work leading to us being unable to touch on friend management. 


**What did you miss in your initial planning for the project (beyond just the requirements)?**

We should have divided the work from the start better and put priorities more accurately eventhough we eventually did so it was too late.

**What process did you use (i.e. Scrum, Kanban..), how was it managed, and what was observed?**
We used a combination of scrum and Kanban. 
We held a scrum twice a week (Monday and Thursday/Friday) to understand where everyone currently stood in the development. On the Monday scrum we also decided future tasks for everybody for the next week. At this point we also updated the Kanban board on the projects page so that the tasks to be done were updated. 


**As a team, did you encounter issues with different team members developing with different IDEs?  In the future, would the team change anything in regard to the uniformity of development environments?**
There was 1 issue we faced where everyone was using a different version of clerk when developing. This caused certain dependent libraries to be accordingly changed. With this there was a point where each of our portions kept rotating between working and breaking. 

We did realise this and spent a day fixing all the dependencies to a fixed version which we made sure no one changed from then on. This was caught several times in the PR before merging which helped a lot in the progress of the project.


**If you were to estimate the efforts required for this project again, what would you consider?  (Really I am asking the team to reflect on the difference between what you thought it would take to complete the project vs what it actually took to deliver it).**

We were well aware of the size of the project when deciding to take it. As mentioned above we underestimated the dependent portions of code greatly increase the time it took. The end of the project was slightly rushed due to this. If we had another 1-2 weeks we would be more confident with our application as the testing would be more thorough. But we learnt form our mistakes from the first 2 weeks of development and improved the process as we went with a solid arrangement by the third week of work.


**What did your team do that you feel is unique or something that the team is especially proud of (was there a big learning moment that the team had in terms of gaining knowledge of a new concept/process that was implemented).**

The biggest moment was actually the start of the project when we decided that we were going to do the discord project. We knew that this was a tough choice and a lot of work but regardless we took the challenge. We are proud that by the end of the given time we had a end product to showcase.


**How did AI impact the development of the project?**
AI was a big help in the app development. As majority of us were new to full stack app development learning the process of connecting all the separate components was extremely useful. We did not use it much for the coding process but for the debugging process. The only part we could not fix with AI was a issue with some tests that needed babel to work but this conflicted with our SWC. Clerk played a big role is not allowing Babel to work. We spent a good amount of time (3-4 days) trying to debug these tests.
