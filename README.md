# Discord Clone Project
The Discord Clone Project HAM is a project meant for online social networking platform that supports users to build and manage communities, connect with each other, and make new friends all through our platform and its user-friendly design thats meant for engaging conversations and seamless interactions.

**[▶ Watch the project video](project.mp4)** — *Click to open and play on GitHub*

## User Requirements
The Discord Clone Project provides an online social networking platform that enables users to create and manage their accounts, change usernames, profile icons, and passwords as needed. Once the account is created, you can send friend request for other users, then you will be all set for a enjoyable conversation through direct messaging. 

Futher, users can create and delete servers, invite others, and customize server settings. Inside the server, they can join and leave text channels, create new ones, and communicate via text, images, and emojis. Users can also manage their friends by adding or removing them, all within a platform designed for engaging conversations and seamless interactions.

## Functional Requirements
The functional requirements of the system include:

- **User Authentication**
  - Allow users to sign up for an account.
  - Provide login and logout functionalities.
  - Display active user status.

- **Friend Management**
  - Facilitate adding and removing friends.
  - Enable searching for friends by username.
  - Create direct messaging channels for private communication.

- **Messaging System**
  - Support sending and receiving messages in text channels.
  - Allow for message editing and deletion.
  - Adding reactions to messages (optional)
  - Allowing attaching files
  - Allow for adding images in channels

- **Server Management**
  - Enable users to create new servers.
  - Allow users to delete their servers when no longer needed.
  - Change server name
  - Provide functionality for inviting users to servers via direct invites or shareable links.
  - Allow users to remove other users from their servers.
  - Enable users to rename their servers and change server icons as desired.
  - Transfer Ownership to another person in the server(optional)

- **Channel Management**
  - Enable server owner to create channels
  - Enable server owner to delete channels
  - Invite server users to a channel
  - Allow removing users from a channel
  - Change channel name

## Non-Functional Requirements
- **Compatibility:** The application must be compatible with major web browsers, including Google Chrome, Opera, Microsoft Edge, Safari, and Firefox.
- **Security:** All communications will utilize HTTPS for secure data transmission.
- **Concurrency:** The system should support up to 10 simultaneous users without performance degradation for now.
- **Scalability** The system should be able to handle increading loads and growth in users and data in the future.
- **Performance:** The system should maintain a maximum response delay of 5 seconds for messages.

## Contraints ##
- Observer design pattern should be used for notification.
- Mediator design pattern should be used to implement user messages.
- Chat server need to follow Singleton design pattern to make sure one instance is running at a given time.
- Command design pattern should be sued to execute commands like changing user profile and joining channel. 

## Proto-Personas

### 1. Server Owner

- **Profile:**
  - **Demographics:** Typically aged 20-40, often tech enthusiasts or individuals with community leadership experience. They may be students, professionals in tech-related fields, or hobbyists who enjoy creating and managing online spaces.
  - **Personality Traits:** Organized, proactive, enjoys facilitating discussions, and often seeks recognition within the community. Generally tech-savvy and willing to learn new features to improve community engagement.
  - **Technology Usage:** Proficient in using online platforms, experienced with managing digital tools, and likely to use multiple community or social management apps.
  
- **Goals:**
  - **Primary Goals:**
    - Build and sustain an active, engaging community.
    - Create an organized server structure with clear roles, rules, and guidelines.
    - Keep members engaged through events, discussions, and a welcoming atmosphere.
  - **Secondary Goals:**
    - Experiment with server features to enhance user experience.
    - Cultivate a positive reputation as a trusted and influential server owner.
  
- **Pain Points:**
  - Difficulty managing a large user base, especially as the community grows.
  - Ensuring that moderators and admins are trained and trusted.
  - Maintaining user engagement and avoiding drop-offs in activity.

- **Key Features Needed:**
  - Robust server and user management tools.
  - Tools for monitoring and reporting community health and activity.
  - Customizable roles and permissions to delegate tasks efficiently.

---

### 2. General User

- **Profile:**
  - **Demographics:** Ranges from teenagers to middle-aged adults, often includes students, young professionals, or casual hobbyists who value connecting with friends and meeting like-minded individuals.
  - **Personality Traits:** Social, curious, values ease of communication, and enjoys being part of communities with shared interests. Not typically interested in the technical aspects of server management.
  - **Technology Usage:** Comfortable with social media and messaging apps but may lack experience with advanced server management features.

- **Goals:**
  - **Primary Goals:**
    - Find and join channels that align with their interests.
    - Easily communicate with friends and other community members.
    - Build new friendships or deepen existing ones through shared activities.
  - **Secondary Goals:**
    - Discover new topics and channels within the server.
    - Occasionally participate in community events or discussions.
  
- **Pain Points:**
  - Difficulty finding relevant or active channels.
  - Overwhelmed by too many notifications or complex navigation.
  - Struggling to keep up with fast-paced or highly active channels.

- **Key Features Needed:**
  - Easy navigation to find and join relevant channels.
  - Simple and intuitive messaging and notification settings.
  - A user-friendly profile and friend management system.

---

### 3. Admin Account

- **Profile:**
  - **Demographics:** Typically older teens to adults with some experience in managing communities, either on this platform or others. Likely to be a volunteer within the server or someone appointed by the server owner.
  - **Personality Traits:** Responsible, attentive, often conflict-averse but willing to enforce guidelines when necessary. Interested in helping build a safe and positive community environment.
  - **Technology Usage:** Experienced in using online communication tools, often proficient in moderation software or tools.

- **Goals:**
  - **Primary Goals:**
    - Maintain a safe and inclusive environment by enforcing server rules.
    - Resolve disputes and assist users with issues in a timely and fair manner.
    - Collaborate with the server owner to create guidelines that are clear and effective.
  - **Secondary Goals:**
    - Develop their own moderation and community management skills.
    - Foster a culture of respect and positive engagement within the community.

- **Pain Points:**
  - Burnout from dealing with frequent disputes or rule violations.
  - Balancing enforcement with maintaining good relations with users.
  - Limited tools for effective moderation in real-time, especially in high-traffic servers.

- **Key Features Needed:**
  - Efficient moderation tools (e.g., for muting, banning, reporting).
  - Access to analytics or reports on community behavior.
  - Clear permissions for moderating content and handling escalations.


## Journey Lines
**Account Creation Journey:**
- User signs up (sets username, password) → Creates account → Changes username → Updates profile icon → Creates a new server.

**Social Interaction Journey:**
- User adds a friend → Searches for a friend → Invites friend to a server → Adds friend to a channel → Engages in messaging within the channel.

## Use Case Diagrams
![use_case_diagram.png](./requirements_and_formal_analysis/use_case_diagram.png)

### Use Case 1: Sign Up for an Account
- **Primary Actor:** User
- **Description:** A new user can create an account on the platform.
- **Precondition:** The user must provide unique credentials (e.g., email or username) and a password.
- **Postcondition:** The user has a new account and is logged in.
- **Main Scenario:**
  1. User selects the "Sign Up" option.
  2. User provides required details (username, email, password).
  3. System verifies if the username and email are unique.
  4. System creates a new account and logs the user in.
- **Extensions:**
  - If the username or email is already in use, display an error message.
- **Assumptions:** The platform has necessary data validation and security measures in place.

---

### Use Case 2: Log In
- **Primary Actor:** User
- **Description:** A registered user can log into their account.
- **Precondition:** The user must have a valid account with correct login credentials.
- **Postcondition:** The user is logged into their account and their status is displayed as active.
- **Main Scenario:**
  1. User selects the "Log In" option.
  2. User enters their username and password.
  3. System verifies the credentials.
  4. System logs the user in and displays their status as active.
- **Extensions:**
  - If the credentials are incorrect, display an error message.
- **Assumptions:** The system stores active user sessions securely.

---

### Use Case 3: Add Friend
- **Primary Actor:** User
- **Description:** A user can add another user to their friend list.
- **Precondition:** The user must know the username or unique ID of the friend they wish to add.
- **Postcondition:** The friend is added to the user’s friend list if they accept the invitation.
- **Main Scenario:**
  1. User searches for a friend by username or unique ID.
  2. User sends a friend request.
  3. Friend receives the request and accepts it.
  4. Both users are added to each other's friend lists.
- **Extensions:**
  - If the username or unique ID does not exist, display an error message.
- **Assumptions:** The user has a valid username to search for.

---

### Use Case 4: Send Message in Text Channel
- **Primary Actor:** User
- **Description:** A user can send a text message in a text channel.
- **Precondition:** The user must be a member of the channel.
- **Postcondition:** The message is sent and displayed in the channel.
- **Main Scenario:**
  1. User navigates to the desired text channel.
  2. User types a message and selects "Send."
  3. System displays the message in the channel.
- **Extensions:**
  - If the user is not a member of the channel, display an error message.
- **Assumptions:** The text channel is functional and accessible to the user.

---

### Use Case 5: Edit Message
- **Primary Actor:** User
- **Description:** A user can edit a previously sent message.
- **Precondition:** The message exists, and the user is the sender.
- **Postcondition:** The message is updated in the channel.
- **Main Scenario:**
  1. User selects their message in the channel.
  2. User edits the content and confirms the changes.
  3. System updates the message in the channel.
- **Extensions:**
  - If the user is not the message sender, they cannot edit it.
- **Assumptions:** Message editing is allowed within a specific time frame after sending.

---

### Use Case 6: Create Server
- **Primary Actor:** User
- **Description:** A user can create a new server.
- **Precondition:** The user is logged in.
- **Postcondition:** A new server is created, with the user as the owner.
- **Main Scenario:**
  1. User selects the "Create Server" option.
  2. User provides a server name and optional server icon.
  3. System creates the server with the user as the owner.
- **Extensions:**
  - If the server name is already in use, display an error message.
- **Assumptions:** Server names are unique across the platform.

---

### Use Case 7: Rename Server
- **Primary Actor:** Server Owner
- **Description:** The server owner can rename the server.
- **Precondition:** The server exists, and the user is the server owner.
- **Postcondition:** The server is renamed.
- **Main Scenario:**
  1. Server owner navigates to the server settings.
  2. Server owner enters a new name for the server.
  3. System updates the server with the new name.
- **Extensions:**
  - If the new name is already in use, display an error message.
- **Assumptions:** The server name can be changed by the owner at any time.

---

### Use Case 8: Create Channel
- **Primary Actor:** Server Owner
- **Description:** The server owner can create a new channel in the server.
- **Precondition:** The user is the server owner.
- **Postcondition:** A new channel is created within the server.
- **Main Scenario:**
  1. Server owner selects "Create Channel" in the server settings.
  2. Server owner provides a name and type for the channel (e.g., text, voice).
  3. System creates the channel within the server.
- **Extensions:**
  - If the channel name is already in use within the server, display an error message.
- **Assumptions:** Channels can be created by the server owner at any time.

---

### Use Case 9: Delete Server
- **Primary Actor:** Server Owner
- **Description:** The server owner can delete their server if they no longer need it.
- **Precondition:** The user is the server owner.
- **Postcondition:** The server is deleted, and all associated channels and messages are removed.
- **Main Scenario:**
  1. Server owner navigates to the server settings.
  2. Server owner selects "Delete Server."
  3. System confirms the action with a prompt.
  4. Server owner confirms the deletion.
  5. System deletes the server and all associated data.
- **Extensions:**
  - If the server has active members, display a warning about the impact on other users.
- **Assumptions:** Only the server owner has the permission to delete the server.

---

### Use Case 10: Transfer Server Ownership
- **Primary Actor:** Server Owner
- **Description:** The server owner can transfer ownership of the server to another user.
- **Precondition:** The server owner is a friend of the new owner, and the new owner is a member of the server.
- **Postcondition:** Ownership of the server is transferred to the selected user.
- **Main Scenario:**
  1. Server owner navigates to the server settings.
  2. Server owner selects "Transfer Ownership."
  3. Server owner selects a new owner from the member list.
  4. System confirms the action with a prompt.
  5. Server owner confirms the transfer.
  6. System assigns server ownership to the new owner.
- **Extensions:**
  - If the selected user is not a friend or not a server member, display an error message.
- **Assumptions:** Transfer of ownership can only be done by the current server owner.

---

### Use Case 11: Invite User to Server
- **Primary Actor:** Server Owner or Server Member (with invite permissions)
- **Description:** A user with the necessary permissions can invite others to the server.
- **Precondition:** The inviting user has permissions to invite others.
- **Postcondition:** The invited user receives a server invite.
- **Main Scenario:**
  1. User selects "Invite to Server."
  2. User enters the invitee’s username or generates a shareable invite link.
  3. System sends the invite to the specified user.
  4. Invitee accepts the invite.
  5. Invitee becomes a member of the server.
- **Extensions:**
  - If the invitee is not on the user’s friend list, display a prompt to add them as a friend first.
- **Assumptions:** Server permissions control who can invite new members.

---

### Use Case 12: Remove User from Server
- **Primary Actor:** Server Owner
- **Description:** The server owner can remove a user from the server.
- **Precondition:** The user to be removed is a member of the server.
- **Postcondition:** The user is removed from the server and no longer has access to server channels.
- **Main Scenario:**
  1. Server owner navigates to the server member list.
  2. Server owner selects the user to remove.
  3. System confirms the removal with a prompt.
  4. Server owner confirms the removal.
  5. System removes the user from the server.
- **Extensions:**
  - If the user is not a server member, display an error message.
- **Assumptions:** Only the server owner can remove users.

---

### Use Case 13: Send Direct Message
- **Primary Actor:** User
- **Description:** A user can send a private direct message to a friend.
- **Precondition:** The user and the recipient are friends.
- **Postcondition:** The message is sent and received by the friend in a private channel.
- **Main Scenario:**
  1. User navigates to the friend's profile.
  2. User opens a direct message channel.
  3. User types a message and selects "Send."
  4. System delivers the message in the direct message channel.
- **Extensions:**
  - If the user and the recipient are no longer friends, display an error message.
- **Assumptions:** Direct messaging is only allowed between friends.

---

### Use Case 14: Edit or Delete Message
- **Primary Actor:** Message Sender
- **Description:** The user can edit or delete a message they have sent.
- **Precondition:** The user must be the sender of the message.
- **Postcondition:** The message is either updated or removed from the channel.
- **Main Scenario:**
  1. User selects a message they have sent.
  2. User chooses to either edit or delete the message.
  3. For edit: User updates the message content and confirms the change.
  4. For delete: User confirms the deletion.
  5. System updates or removes the message accordingly.
- **Extensions:**
  - If the message edit or delete action is restricted by time, display an error message.
- **Assumptions:** Editing and deletion permissions are time-bound for security.

---

### Use Case 15: Add Reaction to Message
- **Primary Actor:** User
- **Description:** A user can react to a message with an emoji.
- **Precondition:** The message exists in a channel where the user is a member.
- **Postcondition:** The reaction is added to the message.
- **Main Scenario:**
  1. User selects a message to react to.
  2. User chooses an emoji reaction.
  3. System adds the reaction to the message.
- **Extensions:**
  - If the user does not have permissions to interact in the channel, display an error message.
- **Assumptions:** The system supports a variety of emoji reactions.

---

### Use Case 16: Attach File to Message
- **Primary Actor:** User
- **Description:** A user can attach a file to a message in a channel.
- **Precondition:** The user has permissions in the channel and the file meets size and format requirements.
- **Postcondition:** The file is attached and sent with the message.
- **Main Scenario:**
  1. User composes a new message.
  2. User selects the "Attach File" option.
  3. User selects a file to attach.
  4. System verifies file requirements.
  5. System attaches the file to the message.
  6. User sends the message with the attached file.
- **Extensions:**
  - If the file does not meet size or format requirements, display an error message.
- **Assumptions:** The platform has secure file handling protocols.

---

### Use Case 17: Change Channel Name
- **Primary Actor:** Server Owner
- **Description:** The server owner can change the name of a channel.
- **Precondition:** The server owner has access to the server settings.
- **Postcondition:** The channel name is updated.
- **Main Scenario:**
  1. Server owner navigates to channel settings.
  2. Server owner enters a new name for the channel.
  3. System updates the channel name.
- **Extensions:**
  - If the channel name is already taken, display an error message.
- **Assumptions:** Channel names can be updated by the server owner at any time.

---

### Use Case 18: Join Channel
- **Primary Actor:** Server Owner
- **Description:** The server owner can add users to the channel.
- **Precondition:** The server owner must be friends with the user. The user must be in the server.
- **Postcondition:** The user has joined the channel.
- **Main Scenario:**
  1. Server owner invites user (already friend) to server.
  2. Invites user to channel.
  3. User accepts invite to channel.
  4. User can use the channel.
- **Extensions:**
  - If the user is not in the friend list, they cannot be invited to the channel.
- **Assumptions:** The channel must already exist.

---

### Use Case 19: Remove User from Channel
- **Primary Actor:** Server Owner
- **Description:** The server owner can remove a user from a channel.
- **Precondition:** The user is a member of the channel.
- **Postcondition:** The user is removed from the channel.
- **Main Scenario:**
  1. Server owner navigates to channel settings.
  2. Server owner selects the user to remove.
  3. System confirms the action with a prompt.
  4. Server owner confirms the removal.
  5. System removes the user from the channel.
- **Extensions:**
  - If the user is not a channel member, display an error message.
- **Assumptions:** Only the server owner has permissions to remove users from the channel.

---

### Use Case 20: Attach Image to Message
- **Primary Actor:** User
- **Description:** A user can attach an image to a message in a channel.
- **Precondition:** The user has permissions in the channel and the image meets size and format requirements.
- **Postcondition:** The image is attached and sent with the message.
- **Main Scenario:**
  1. User composes a new message.
  2. User selects the "Attach Image" option.
  3. User selects an image to attach.
  4. System verifies image requirements.
  5. System attaches the image to the message.
  6. User sends the message with the attached image.
- **Extensions:**
  - If the image does not meet size or format requirements, display an error message.
- **Assumptions:** The platform has secure image handling protocols.

---

### Use Case 21: Create Direct Messaging Channel
- **Primary Actor:** User
- **Description:** A user can create a private messaging channel with a friend.
- **Precondition:** The user and friend are on each other’s friend lists.
- **Postcondition:** A direct messaging channel is created for private communication.
- **Main Scenario:**
  1. User opens friend’s profile.
  2. User selects "Start Direct Message."
  3. System creates a direct messaging channel between the two users.
- **Extensions:**
  - If the users are not friends, display an error message.
- **Assumptions:** Direct messages are allowed only between friends.

---

### Use Case 22: Display Active User Status
- **Primary Actor:** System
- **Description:** The system displays the online or offline status of users.
- **Precondition:** The user has logged into their account or logged out.
- **Postcondition:** The user’s status is updated for others to view.
- **Main Scenario:**
  1. User logs in, and the system updates their status to "Online."
  2. Friends see the user’s active status.
  3. When the user logs out, the system updates their status to "Offline."
- **Extensions:**
  - If the user goes idle, the system may display an "Idle" status.
- **Assumptions:** User status updates are automatically handled by the system.




<!-- ### Use Case: Sign Up
- **Primary Actor:** User
- **Description:** This use case describes the process of a user creating a new account on the platform.
- **Precondition:** The user must access the sign-up page.
- **Postcondition:** A new user account is created, and the user is logged in.
- **Main Scenario:**
  1. User navigates to the sign-up page.
  2. User enters a username, password, and profile icon.
  3. User submits the registration form.
  4. System validates the input and creates a new account.
  5. User is redirected to their dashboard.
- **Extensions:**
  - If the username is already taken, the system informs the user and prompts for a new username.
- **Assumptions:** Users have internet access and valid information to register.

### Use Case: Login
- **Primary Actor:** User
- **Description:** This use case describes the process of a user logging into their account.
- **Precondition:** The user must have an existing account.
- **Postcondition:** The user is logged into the system and can access their dashboard.
- **Main Scenario:**
  1. User navigates to the login page.
  2. User enters their username and password.
  3. User submits the login form.
  4. System validates the credentials and grants access.
- **Extensions:**
  - If the credentials are incorrect, the system informs the user and prompts to re-enter.
- **Assumptions:** The user remembers their login credentials.

### Use Case: Create Server
- **Primary Actor:** Server Owner
- **Description:** This use case describes how a server owner creates a new server.
- **Precondition:** The user must be logged in.
- **Postcondition:** A new server is created and visible in the user's dashboard.
- **Main Scenario:**
  1. Server owner selects the option to create a new server.
  2. Server owner enters the server name and selects settings.
  3. Server owner submits the creation form.
  4. System creates the server and adds it to the user's list.
- **Extensions:**
  - If the server name is invalid, the system prompts the user to enter a valid name.
- **Assumptions:** Users are familiar with server creation processes.

### Use Case: Send Message
- **Primary Actor:** User
- **Description:** This use case describes how a user sends a message in a channel.
- **Precondition:** The user must be a member of the channel.
- **Postcondition:** The message is sent and displayed in the channel.
- **Main Scenario:**
  1. User navigates to a channel.
  2. User types a message in the input field.
  3. User clicks the send button.
  4. System processes the message and displays it in the channel.
- **Extensions:**
  - If the message exceeds the character limit, the system informs the user.
- **Assumptions:** Users are familiar with text messaging functionality.

### Use Case: Invite Users to Server
- **Primary Actor:** Server Owner
- **Description:** This use case details how a server owner invites users to join their server.
- **Precondition:** The user must own a server and be logged in.
- **Postcondition:** Invited users receive an invitation link.
- **Main Scenario:**
  1. Server owner selects the invite option from the server settings.
  2. Server owner enters usernames or email addresses.
  3. Server owner submits the invitation request.
  4. System sends invitations to the specified users.
- **Extensions:**
  - If a username is not found, the system notifies the server owner.
- **Assumptions:** Server owners know the usernames or email addresses of potential members.

### Use Case: Join Channel
- **Primary Actor:** Server Owner
- **Description:** The server owner can add users to the channel.
- **Precondition:** The server owner must be friends with the user. The user must be in the server.
- **Postcondition:** The user has joined the channel.
- **Main Scenario:**
  1. Server owner invites user (already friend) to server.
  2. Invites user to channel.
  3. User accepts invite to channel.
  4. User can use the channel.
- **Extensions:**
  - If the user is not in the friend list, they cannot be invited to the channel.
- **Assumptions:** The channel must already exist. -->
