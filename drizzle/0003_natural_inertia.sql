CREATE TABLE `payment_history` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`bill_id` integer NOT NULL,
	`serial_number` text NOT NULL,
	`bill_number` text NOT NULL,
	`party_name` text NOT NULL,
	`major_item` text NOT NULL,
	`amount` real NOT NULL,
	`total_paid_after` real NOT NULL,
	`balance_after` real NOT NULL,
	`payment_method` text NOT NULL,
	`payment_method_other` text DEFAULT '' NOT NULL,
	`cheque_number` text DEFAULT '' NOT NULL,
	`payment_date` text NOT NULL,
	`recorded_by` text NOT NULL,
	`source_key` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `payment_history_source_key_unique` ON `payment_history` (`source_key`);