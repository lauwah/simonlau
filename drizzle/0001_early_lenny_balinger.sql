CREATE TABLE `authorized_teachers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` text,
	`addedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `authorized_teachers_id` PRIMARY KEY(`id`),
	CONSTRAINT `authorized_teachers_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `survey_challenges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surveyId` int NOT NULL,
	`challenges` text,
	`supportNeeded` text,
	`suggestions` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `survey_challenges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `survey_digital_literacy` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surveyId` int NOT NULL,
	`topicsCovered` text,
	`studentNeeds` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `survey_digital_literacy_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `survey_questions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sectionId` varchar(100) NOT NULL,
	`sectionTitle` varchar(200) NOT NULL,
	`questionId` varchar(100) NOT NULL,
	`questionType` enum('single','multiple','text','scale') NOT NULL,
	`questionText` text NOT NULL,
	`options` text,
	`required` varchar(10) NOT NULL DEFAULT 'yes',
	`order` int NOT NULL,
	`active` varchar(10) NOT NULL DEFAULT 'yes',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `survey_questions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `survey_scenarios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surveyId` int NOT NULL,
	`scenarios` text,
	`successCase` text,
	`impacts` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `survey_scenarios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `survey_tool_usage` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surveyId` int NOT NULL,
	`eclassPiaUsed` varchar(10),
	`eclassPiaFeatures` text,
	`eclassPiaFrequency` varchar(50),
	`toolsUsed` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `survey_tool_usage_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `surveys` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`teacherEmail` varchar(320) NOT NULL,
	`teacherName` text,
	`subjects` text,
	`teachingYears` varchar(50),
	`hasAiTraining` varchar(10),
	`ecmdStage` enum('E','C','M','D'),
	`ecmdEngageChecks` text,
	`ecmdCreateChecks` text,
	`ecmdManageChecks` text,
	`ecmdDesignChecks` text,
	`status` enum('draft','submitted') NOT NULL DEFAULT 'draft',
	`submittedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `surveys_id` PRIMARY KEY(`id`)
);
