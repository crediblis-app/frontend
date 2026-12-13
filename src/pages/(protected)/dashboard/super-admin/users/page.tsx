import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { TabsAnimated } from "@/components/animated/ui";
import { For } from "@/components/common/for";
import { IconBox } from "@/components/common/IconBox";
import { NavLink } from "@/components/common/NavLink";
import { Button } from "@/components/ui";
import { createDataTableColumnHelper, useDataTable } from "@/components/ui/data-table";
import { Form } from "@/components/ui/form";
import { inviteAdminMutation, removeAdminMutation } from "@/lib/react-query/mutationOptions";
import {
	adminsQuery,
	patientsQuery,
	professionalsQuery,
	type AdminsQueryResultType,
	type PatientsQueryResultType,
	type ProfessionalsQueryResultType,
} from "@/lib/react-query/queryOptions";
import { cnJoin } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/formatters";
import { Main } from "@/pages/-components/Main";
import { InputField } from "@/pages/auth/-components/FormPartsShared";
import { professionalStatusDetails } from "../-constants/users";
import { DashboardDataTable } from "../../-components/DashboardDataTableShared";
import { DashboardSearch } from "../../-components/DashboardSearch";
import { DashboardTabsList, DashboardTabsTrigger } from "../../-components/DashboardTabs";

const userTabValues = ["patients", "admins", "professionals"] as const;

/* eslint-disable perfectionist/sort-objects -- TanStack Router infers types from option order */
export const Route = createFileRoute("/(protected)/dashboard/super-admin/users/")({
	component: SuperAdminUsersPage,
	validateSearch: z.object({
		query: z.string().default("").catch(""),
		tab: z.enum(userTabValues).default("patients").catch("patients"),
	}),
	search: { middlewares: [stripSearchParams({ query: "", tab: "patients" })] },
	loader: ({ context }) =>
		Promise.all([
			context.queryClient.query({ ...patientsQuery(), staleTime: "static" }),
			context.queryClient.query({ ...adminsQuery(), staleTime: "static" }),
			context.queryClient.query({ ...professionalsQuery(), staleTime: "static" }),
		]),
});
/* eslint-enable perfectionist/sort-objects */

function SuperAdminUsersPage() {
	const { query, tab } = Route.useSearch();
	const navigate = Route.useNavigate();

	const { data: patients } = useSuspenseQuery(patientsQuery());
	const { data: admins } = useSuspenseQuery(adminsQuery());
	const { data: professionals } = useSuspenseQuery(professionalsQuery());

	const [isAddAdminOpen, setIsAddAdminOpen] = useState(false);

	const userTabs = [
		{
			content: <PatientsTable patients={patients} query={query} />,
			label: `Patients (${patients.length})`,
			value: "patients",
		},
		{
			content: (
				<div className="flex flex-col gap-6">
					{isAddAdminOpen && <AddAdminForm onClose={() => setIsAddAdminOpen(false)} />}
					<AdminsTable admins={admins} query={query} />
				</div>
			),
			label: `Admin (${admins.length})`,
			value: "admins",
		},
		{
			content: <ProfessionalsTable professionals={professionals} query={query} />,
			label: `Professionals (${professionals.length})`,
			value: "professionals",
		},
	] satisfies Array<{ content: React.ReactNode; label: string; value: (typeof userTabValues)[number] }>;

	const addAdminButton = (
		<Button
			theme={isAddAdminOpen ? "primary-outline" : "none"}
			size="none"
			aria-expanded={isAddAdminOpen}
			className={cnJoin(
				"h-10 shrink-0 gap-2 px-4 text-[12px] font-normal lg:h-16 lg:gap-3 lg:px-6 lg:text-[14px]",
				isAddAdminOpen && "border",
				!isAddAdminOpen && "text-crediblis-grey-dark-hover"
			)}
			onClick={() => setIsAddAdminOpen(true)}
		>
			<IconBox icon="lucide:plus" className="size-3 lg:size-6" />
			Add Admin
		</Button>
	);

	return (
		<Main className="gap-4">
			{tab === "admins" && <div className="flex justify-end lg:hidden">{addAdminButton}</div>}

			<TabsAnimated.Root
				value={tab}
				onValueChange={(value) => {
					const selectedTab = userTabs.find((userTab) => userTab.value === value);

					if (!selectedTab) return;

					void navigate({ replace: true, search: (prev) => ({ ...prev, tab: selectedTab.value }) });
				}}
				className="gap-6"
			>
				<DashboardTabsList>
					<For
						each={userTabs}
						renderItem={(userTab) => (
							<DashboardTabsTrigger key={userTab.value} value={userTab.value}>
								{userTab.label}
							</DashboardTabsTrigger>
						)}
					/>
				</DashboardTabsList>

				<div className="flex items-center gap-4">
					<div className="grow">
						<DashboardSearch
							placeholder="Search by name or email"
							value={query}
							onValueChange={(value) =>
								void navigate({ replace: true, search: (prev) => ({ ...prev, query: value }) })
							}
						/>
					</div>

					{tab === "admins" && <div className="max-lg:hidden">{addAdminButton}</div>}
				</div>

				<TabsAnimated.ContentList>
					{/* NOTE - `.map` instead of `For`: animate-ui's TabsContents reads the `value` prop of its direct children to find the active pane */}
					{userTabs.map((userTab) => (
						<TabsAnimated.Content key={userTab.value} value={userTab.value}>
							{userTab.content}
						</TabsAnimated.Content>
					))}
				</TabsAnimated.ContentList>
			</TabsAnimated.Root>
		</Main>
	);
}

// TODO - Derive from the backend API schema once it exists
const AddAdminSchema = z.object({
	email: z.email("Enter a valid email address"),
	fullName: z.string().trim().min(1, "Enter the admin's full name"),
});

function AddAdminForm(props: { onClose: () => void }) {
	const { onClose } = props;

	const inviteAdminMutationResult = useMutation(inviteAdminMutation());

	const form = useForm({
		defaultValues: { email: "", fullName: "" },
		resolver: zodResolver(AddAdminSchema),
	});

	const onSubmit = form.handleSubmit((data) => {
		inviteAdminMutationResult.mutate(data, {
			onSuccess: () => {
				toast.success("Admin invited", { description: `We've sent an invite to ${data.email}.` });
				onClose();
			},
		});
	});

	return (
		<Form.Root
			form={form}
			onSubmit={(event) => void onSubmit(event)}
			className="flex flex-col rounded-[24px] bg-crediblis-white px-5 py-12 lg:px-8 lg:pt-12 lg:pb-7"
		>
			<div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
				<InputField
					control={form.control}
					name="fullName"
					label="Full name"
					placeholder="Enter admin full name"
					autoComplete="off"
				/>
				<InputField
					control={form.control}
					name="email"
					label="Email address"
					placeholder="Enter email address"
					type="email"
					autoComplete="off"
				/>
			</div>

			<div className="mt-8 flex gap-6">
				<Button
					type="submit"
					size="none"
					isLoading={inviteAdminMutationResult.isPending}
					isDisabled={inviteAdminMutationResult.isPending}
					className="h-12 px-6 text-[12px] font-normal lg:text-[14px]"
				>
					Add Admin
				</Button>
				<Button
					theme="primary-light"
					size="none"
					className="h-12 px-6 text-[12px] font-normal lg:text-[14px]"
					onClick={onClose}
				>
					Cancel
				</Button>
			</div>
		</Form.Root>
	);
}

// TODO - Move the search to the list endpoints' query params once the backend supports it
// == Email isn't a visible column, so it's kept as a hidden one for the global filter to search
const hiddenColumns = { email: false };

function UserName(props: { email: string; name: string }) {
	const { email, name } = props;

	return (
		<>
			<p>{name}</p>
			<p className="mt-1 text-[10px] font-normal text-crediblis-grey-normal lg:text-[12px]">{email}</p>
		</>
	);
}

type Patient = PatientsQueryResultType[number];

const patientColumnHelper = createDataTableColumnHelper<Patient>();

const patientColumns = patientColumnHelper.columns([
	patientColumnHelper.accessor("name", {
		cell: ({ row }) => <UserName name={row.original.name} email={row.original.email} />,
		header: "Name",
	}),
	patientColumnHelper.accessor("email", { header: "Email" }),
	patientColumnHelper.accessor("phoneNumber", { header: "Phone Number" }),
	patientColumnHelper.accessor("location", { header: "Location" }),
	patientColumnHelper.accessor("dateJoined", {
		cell: ({ getValue }) => formatDate(getValue(), "d MMM yyyy"),
		enableGlobalFilter: false,
		header: "Date Joined",
	}),
	patientColumnHelper.accessor("requestCount", { enableGlobalFilter: false, header: "Request" }),
]);

function PatientsTable(props: { patients: PatientsQueryResultType; query: string }) {
	const { patients, query } = props;

	const table = useDataTable({
		columns: patientColumns,
		data: patients,
		getRowId: (row) => row.id,
		state: { columnVisibility: hiddenColumns, globalFilter: query },
	});

	return (
		<DashboardDataTable
			table={table}
			emptyMessage="No patient matches your search."
			classNames={{ base: "lg:px-[75px]" }}
		/>
	);
}

type Admin = AdminsQueryResultType[number];

const adminColumnHelper = createDataTableColumnHelper<Admin>();

const adminColumns = adminColumnHelper.columns([
	adminColumnHelper.accessor("name", {
		cell: ({ row }) => <UserName name={row.original.name} email={row.original.email} />,
		header: "Name",
	}),
	adminColumnHelper.accessor("email", { header: "Email" }),
	adminColumnHelper.accessor("phoneNumber", { header: "Phone Number" }),
	adminColumnHelper.accessor("status", {
		cell: ({ getValue }) => <span className="text-crediblis-green-normal">{getValue()}</span>,
		enableGlobalFilter: false,
		header: "Status",
	}),
	adminColumnHelper.accessor("dateJoined", {
		cell: ({ getValue }) => formatDate(getValue(), "d MMM yyyy"),
		enableGlobalFilter: false,
		header: "Date Joined",
	}),
	adminColumnHelper.accessor("handledCount", { enableGlobalFilter: false, header: "Handled" }),
	adminColumnHelper.display({
		cell: ({ row }) => <RemoveAdminButton admin={row.original} />,
		header: () => <span className="sr-only">Actions</span>,
		id: "actions",
	}),
]);

function AdminsTable(props: { admins: AdminsQueryResultType; query: string }) {
	const { admins, query } = props;

	const table = useDataTable({
		columns: adminColumns,
		data: admins,
		getRowId: (row) => row.id,
		state: { columnVisibility: hiddenColumns, globalFilter: query },
	});

	return <DashboardDataTable table={table} emptyMessage="No admin matches your search." />;
}

function RemoveAdminButton(props: { admin: Admin }) {
	const { admin } = props;

	const removeAdminMutationResult = useMutation(removeAdminMutation());

	return (
		<button
			type="button"
			aria-label={`Remove ${admin.name}`}
			disabled={removeAdminMutationResult.isPending}
			className="text-crediblis-red disabled:opacity-50"
			onClick={() =>
				removeAdminMutationResult.mutate(admin.id, {
					onSuccess: () => toast.success(`${admin.name} has been removed`),
				})
			}
		>
			<IconBox icon="lucide:trash" className="size-4" />
		</button>
	);
}

type Professional = ProfessionalsQueryResultType[number];

const professionalColumnHelper = createDataTableColumnHelper<Professional>();

const professionalColumns = professionalColumnHelper.columns([
	professionalColumnHelper.accessor("fullName", {
		cell: ({ row }) => <UserName name={row.original.fullName} email={row.original.email} />,
		header: "Name",
	}),
	professionalColumnHelper.accessor("email", { header: "Email" }),
	professionalColumnHelper.accessor("profession", { header: "Profession" }),
	professionalColumnHelper.accessor("phoneNumber", { header: "Phone" }),
	professionalColumnHelper.accessor((row) => `${row.lgaOfResidence}, ${row.stateOfResidence}`, {
		header: "Location",
		id: "location",
	}),
	professionalColumnHelper.accessor("status", {
		cell: ({ getValue }) => {
			const statusDetails = professionalStatusDetails[getValue()];

			return <span className={statusDetails.className}>{statusDetails.label}</span>;
		},
		enableGlobalFilter: false,
		header: "Status",
	}),
	professionalColumnHelper.accessor("dateJoined", {
		cell: ({ getValue }) => formatDate(getValue(), "do MMM yyyy"),
		enableGlobalFilter: false,
		header: "Date Joined",
	}),
	professionalColumnHelper.display({
		cell: ({ row }) => (
			<NavLink
				to="/dashboard/super-admin/users/professionals/$professionalId"
				params={{ professionalId: row.original.id }}
				aria-label={`View ${row.original.fullName}`}
				// == Stretches the link over the whole row so any part of it opens the professional
				className="after:absolute after:inset-0"
			>
				<IconBox icon="lucide:chevron-right" className="size-4" />
			</NavLink>
		),
		header: () => <span className="sr-only">View</span>,
		id: "view",
	}),
]);

function ProfessionalsTable(props: { professionals: ProfessionalsQueryResultType; query: string }) {
	const { professionals, query } = props;

	const table = useDataTable({
		columns: professionalColumns,
		data: professionals,
		getRowId: (row) => row.id,
		state: { columnVisibility: hiddenColumns, globalFilter: query },
	});

	return (
		<DashboardDataTable
			table={table}
			emptyMessage="No professional matches your search."
			classNames={{
				base: "lg:min-h-[405px] lg:px-9",
				tableCell: "lg:pr-6",
				tableHead: "lg:pr-6",
				tableRow: "relative",
			}}
		/>
	);
}
