ALTER TABLE `bills` ADD `gst_number` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `bills` ADD `paid_amount` real DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `bills` ADD `payment_method` text DEFAULT 'Account Transfer' NOT NULL;--> statement-breakpoint
ALTER TABLE `bills` ADD `payment_method_other` text DEFAULT '' NOT NULL;