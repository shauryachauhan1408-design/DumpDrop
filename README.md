# DumpDrop

## Description
This is a simple webapp to share files with people in real time without storing them on servers. It has a beautiful background and fun avatar & usernames. And it doesn't require any account creation.

## For reviewer
- No account creation or credentials required to test
- You need 2 devices or two browsers or incognito mode for testing **and both profiles should be online at the time of transferring files**
- You can add multiple files at once but not one by one. One by one replaces the file.
- Max size for each file is capped to 25 mb and total size (all files combined) is 100mb (recommended, not capped)

![App Screenshot](./screenshots/home.png)

## Overview and Features

You can share files (each under 25mb, total upto 100mb recommended) with friends easily by drag and dropping the files on homepage and hitting share.

Hitting share generates a unique dumpdrop url that you can share with your friend.

You can also password protect your files before sharing. Just remember you'll have to share dumpdrop ulr as well as password with your friend.

**Both of you and your friend need to be online at the same time during the transfer of files.**

Each time you open the app, you get a new user alias and the files you share will be under that alias. The reciever can see your alias name and total number of files you shared on the reciever side.

## How I made it

Early idea was to built it using shadcn primitive components. The final result looked flat and not so interesting. The major problem of such a kind of app is the UI. You want to keep it simple for the users to use it and at the same time make it interesting enough so that users come back next time.

I decided to use an animated shader as background that instantly made the same old flat design alive.

But there was still something missing, it was still very boring. So I introduced random temporary users. Each time you open the app, you'll get a random user and the number of files you shared when they open your shared url and hit download.

I decided to keep funny avatars with funny names for temporary users to make it more entertaining.

I used [trystero](https://trystero.dev/) for handling connections and file transfers. I learnt about it and webrtc using ai. I also learnt some webrtc networking concepts when i started facing networking bugs during development.

## Local Project Setup
- Clone the repository in your local filesystem
- Change current working directory into cloned directory
- Run `pnpm i` to install dependencies
- Run `pnpm build` to build the project
- Run `pnpm start` to start the project at http://localhost:3000

## Tech Stack
- Nextjs 16
- React 19
- Typescript
- Tailwindcss 4
- Trystero
- Shadcn 4

## Customisations
- **MAX_FILE_SIZE** (default 25mb) : Max file size limit for each file (in bytes)
-  **REACT_DROPZONE_ACCEPT** (default *) : Limit accepted file types e.g. pdf, jpeg, png, etc.
- **TRYSTERO_MAX_USERS** (default 2): Maximum allowed users in a room at single point of time
- **TRYSTERO_IDENTITY** (default "local"): Switch it to "none" for local testing. Each tab gets new unique trystero user.
- **TRYSTERO_APP_ID** : Globally unique app identifier for trystero

## AI Help
- Understand [trystero](https://trystero.dev/docs/) room creation, actions, message sharing, error handling, multi file sharing in parallel, password based rooms using latest documentation with ai
- Found components - [dropzone](https://www.shadcnblocks.com/component/dropzone/dropzone-images-1), [Dither Shader Background](https://www.shadcn.io/shaders/dither-gradient-shader)
- Found libraries - [Joyful](https://npmx.dev/package/joyful) for usernames, [Dicebear](https://www.dicebear.com/) for avatars
- Recall useRef react hook syntax and usecase for stroring room so that it does not change evertime on re renders
- Position dither shader background in nextjs root layout


## UI Screenshots
### Home
![Home](./screenshots/home.png)

### Room Page
![Room](./screenshots/room.png)

### Shared Files
![Shared Files](./screenshots/shared-files.png)
