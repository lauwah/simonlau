CREATE TABLE `ecmd_journey_comments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`recordId` int NOT NULL,
	`userId` int NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ecmd_journey_comments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ecmd_journey_likes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`recordId` int NOT NULL,
	`userId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ecmd_journey_likes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ecmd_journey_records` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`stage` enum('engage','create','manage','design') NOT NULL,
	`level` enum('basic','proficient','advanced') NOT NULL,
	`title` varchar(200) NOT NULL,
	`aiTools` text NOT NULL,
	`scenario` varchar(100) NOT NULL,
	`description` text NOT NULL,
	`prompt` text,
	`reflection` text NOT NULL,
	`challenges` text,
	`solutions` text,
	`improvements` text,
	`attachments` text,
	`visibility` enum('private','school','public') NOT NULL DEFAULT 'private',
	`likesCount` int NOT NULL DEFAULT 0,
	`commentsCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ecmd_journey_records_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_ecmd_profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`department` varchar(100),
	`userType` enum('teacher','student') NOT NULL DEFAULT 'teacher',
	`level` int NOT NULL DEFAULT 1,
	`experience` int NOT NULL DEFAULT 0,
	`totalRecords` int NOT NULL DEFAULT 0,
	`completedCells` int NOT NULL DEFAULT 0,
	`inProgressCells` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_ecmd_profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_ecmd_profiles_userId_unique` UNIQUE(`userId`)
);
