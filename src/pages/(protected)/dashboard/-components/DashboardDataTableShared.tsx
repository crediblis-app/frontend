import type { RowData } from "@tanstack/react-table";
import { isFunction } from "@zayne-labs/toolkit-type-helpers";
import { DataTable } from "@/components/ui/data-table";
import { cnMerge } from "@/lib/utils/cn";

function DashboardDataTable<TData extends RowData>(props: React.ComponentProps<typeof DataTable<TData>>) {
	const { classNames, ...restOfProps } = props;

	return (
		<DataTable
			{...restOfProps}
			classNames={{
				...classNames,
				base: cnMerge(
					"rounded-[24px] bg-crediblis-white px-5 py-12 lg:min-h-[516px] lg:px-13 lg:py-16",
					classNames?.base
				),
				tableBody: cnMerge("[&_tr:first-child>td]:pt-0", classNames?.tableBody),
				tableCell: cnMerge(
					`px-0 py-9 pr-6 align-top text-[12px] font-medium whitespace-nowrap
					text-crediblis-grey-dark-hover last:pr-0 lg:pr-10 lg:text-[14px] lg:last:pr-0`,
					classNames?.tableCell
				),
				tableHead: cnMerge(
					`h-auto px-0 pr-6 pb-4 text-[10px] font-normal text-crediblis-grey-normal last:pr-0 lg:pr-10
					lg:text-[12px] lg:last:pr-0`,
					classNames?.tableHead
				),
				tableHeader: cnMerge("[&_tr]:border-0", classNames?.tableHeader),
				tableRow: (rowProps) => {
					return cnMerge(
						"border-crediblis-grey-light-hover hover:bg-transparent",
						isFunction(classNames?.tableRow) ? classNames.tableRow(rowProps) : classNames?.tableRow
					);
				},
			}}
		/>
	);
}

export { DashboardDataTable };
