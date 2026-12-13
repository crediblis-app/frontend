"use client";

import type { RowData } from "@tanstack/react-table";
import * as Table from "@/components/ui/table";
import { cnMerge } from "@/lib/utils/cn";
import type { DataTableInstance, DataTableRow } from "./data-table-types";

type DataTableClassNames<TData extends RowData = RowData> = {
	base?: string;
	tableBody?: string;
	tableCell?: string;
	tableContainer?: string;
	tableHead?: string;
	tableHeader?: string;
	tableRoot?: string;
	tableRow?: string | ((props: { index: number; row: DataTableRow<TData> }) => string | undefined);
	tableScrollAreaThumb?: string;
};

export function DataTable<TData extends RowData>(
	props: React.ComponentProps<"div"> & {
		classNames?: DataTableClassNames<TData>;
		emptyMessage?: string;
		table: DataTableInstance<TData>;
	}
) {
	const {
		children,
		className,
		classNames,
		emptyMessage = "No results found.",
		table,
		...restOfProps
	} = props;
	const rows = table.getRowModel().rows;
	const visibleColumnCount = table.getVisibleLeafColumns().length;

	const renderTableBody = () => {
		if (rows.length === 0) {
			return (
				<Table.Row>
					<Table.Cell colSpan={visibleColumnCount} className="h-28 text-center">
						{emptyMessage}
					</Table.Cell>
				</Table.Row>
			);
		}

		return rows.map((row, index) => (
			<Table.Row
				key={row.id}
				className={
					typeof classNames?.tableRow === "function" ?
						classNames.tableRow({ index, row })
					:	classNames?.tableRow
				}
			>
				{row.getVisibleCells().map((cell) => (
					<Table.Cell
						key={cell.id}
						className={cnMerge(
							classNames?.tableCell,
							cell.column.columnDef.meta?.classNames?.column
						)}
					>
						<table.FlexRender cell={cell} />
					</Table.Cell>
				))}
			</Table.Row>
		));
	};

	return (
		<div className={cnMerge("flex min-w-0 flex-col", className, classNames?.base)} {...restOfProps}>
			{children}

			<Table.Root
				classNames={{
					container: classNames?.tableContainer,
					scrollAreaThumb: classNames?.tableScrollAreaThumb,
					table: classNames?.tableRoot,
				}}
			>
				<Table.Header className={classNames?.tableHeader}>
					{table.getHeaderGroups().map((headerGroup) => (
						<Table.Row
							key={headerGroup.id}
							className={cnMerge(
								"hover:bg-transparent",
								typeof classNames?.tableRow === "string" && classNames.tableRow
							)}
						>
							{headerGroup.headers.map((header) => (
								<Table.Head
									key={header.id}
									colSpan={header.colSpan}
									className={cnMerge(
										classNames?.tableHead,
										header.column.columnDef.meta?.classNames?.column
									)}
								>
									{header.isPlaceholder ? null : <table.FlexRender header={header} />}
								</Table.Head>
							))}
						</Table.Row>
					))}
				</Table.Header>

				<Table.Body className={classNames?.tableBody}>{renderTableBody()}</Table.Body>
			</Table.Root>
		</div>
	);
}

export type { DataTableClassNames };
