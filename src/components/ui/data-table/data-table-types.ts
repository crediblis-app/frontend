import {
	columnFilteringFeature,
	columnVisibilityFeature,
	createFilteredRowModel,
	globalFilteringFeature,
	metaHelper,
	tableFeatures,
	type ReactTable,
	type Row,
	type RowData,
} from "@tanstack/react-table";

type DataTableColumnMeta = {
	classNames?: {
		column?: string;
	};
};

export const dataTableFeatures = tableFeatures({
	columnFilteringFeature,
	columnMeta: metaHelper<DataTableColumnMeta>(),
	columnVisibilityFeature,
	filteredRowModel: createFilteredRowModel(),
	globalFilteringFeature,
});

export type DataTableInstance<TData extends RowData> = ReactTable<typeof dataTableFeatures, TData>;

export type DataTableRow<TData extends RowData> = Row<typeof dataTableFeatures, TData>;
