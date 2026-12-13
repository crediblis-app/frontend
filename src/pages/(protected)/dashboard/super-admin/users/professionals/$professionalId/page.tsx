import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, linkOptions } from "@tanstack/react-router";
import { toast } from "sonner";
import { BackLink } from "@/components/common/BackLink";
import { IconBox } from "@/components/common/IconBox";
import { Button, DropdownMenu } from "@/components/ui";
import { DropZone } from "@/components/ui/drop-zone";
import { PROFESSIONAL_STATUS } from "@/lib/constants/professionalStatus";
import {
	approveProfessionalMutation,
	deactivateProfessionalMutation,
	rejectProfessionalMutation,
	removeProfessionalMutation,
} from "@/lib/react-query/mutationOptions";
import { professionalQuery, type ProfessionalQueryResultType } from "@/lib/react-query/queryOptions";
import { Main } from "@/pages/-components/Main";
import { ProfessionalProfileDetails } from "../../../../-components/ProfessionalProfileDetails";

export const Route = createFileRoute(
	"/(protected)/dashboard/super-admin/users/professionals/$professionalId/"
)({
	component: SuperAdminProfessionalPage,
	loader: ({ context, params }) =>
		context.queryClient.query({ ...professionalQuery(params.professionalId), staleTime: "static" }),
});

const professionalsTabLinkOptions = linkOptions({
	search: { tab: "professionals" },
	to: "/dashboard/super-admin/users",
});

function SuperAdminProfessionalPage() {
	const { professionalId } = Route.useParams();

	const professionalQueryResult = useSuspenseQuery(professionalQuery(professionalId));

	const isPending = professionalQueryResult.data.status === PROFESSIONAL_STATUS.PENDING;

	return (
		<Main className="gap-6 lg:gap-8">
			<div className="flex items-center justify-between gap-4">
				<BackLink {...professionalsTabLinkOptions} />
				{!isPending && <ProfessionalActionsMenu professional={professionalQueryResult.data} />}
			</div>

			<section className="rounded-[24px] bg-crediblis-white px-7 py-11 lg:px-13 lg:py-14">
				<h2 className="sr-only">Professional details</h2>
				<ProfessionalProfileDetails
					professional={professionalQueryResult.data}
					hideDateOfBirthOnMobile={true}
				/>
			</section>

			<ProfessionalDocument certificate={professionalQueryResult.data.certificate} />

			{isPending && <ApplicationReviewActions professional={professionalQueryResult.data} />}
		</Main>
	);
}

type ProfessionalProps = {
	professional: ProfessionalQueryResultType;
};

function ProfessionalActionsMenu(props: ProfessionalProps) {
	const { professional } = props;

	const navigate = Route.useNavigate();

	const deactivateMutationResult = useMutation(deactivateProfessionalMutation());
	const removeMutationResult = useMutation(removeProfessionalMutation());

	return (
		<DropdownMenu.Root>
			<DropdownMenu.Trigger
				aria-label={`Manage ${professional.fullName}`}
				className="grid size-8 place-items-center rounded-full text-crediblis-grey-dark-hover
					hover:bg-crediblis-grey-light"
			>
				<IconBox icon="lucide:ellipsis" className="size-5" />
			</DropdownMenu.Trigger>

			<DropdownMenu.Content
				align="end"
				className="min-w-[148px] rounded-[12px] border-0 bg-crediblis-white p-2 shadow-lg
					shadow-crediblis-grey-dark-hover/10"
			>
				<DropdownMenu.Item
					className="gap-2 px-3 py-2 text-[12px] text-crediblis-grey-dark-hover lg:text-[14px]"
					onClick={() =>
						deactivateMutationResult.mutate(professional.id, {
							onSuccess: () => toast.success(`${professional.fullName} has been deactivated`),
						})
					}
				>
					<IconBox icon="lucide:x" className="size-4 text-crediblis-grey-dark-hover" />
					Deactivate
				</DropdownMenu.Item>

				<DropdownMenu.Item
					variant="destructive"
					className="gap-2 px-3 py-2 text-[12px] text-crediblis-red lg:text-[14px]"
					onClick={() =>
						removeMutationResult.mutate(professional.id, {
							onSuccess: () => {
								toast.success(`${professional.fullName} has been removed`);
								void navigate({ replace: true, ...professionalsTabLinkOptions });
							},
						})
					}
				>
					<IconBox icon="lucide:trash" className="size-4 text-crediblis-red" />
					Remove
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	);
}

function ProfessionalDocument(props: { certificate: ProfessionalQueryResultType["certificate"] }) {
	const { certificate } = props;

	return (
		<section className="rounded-[24px] bg-crediblis-white px-7 py-11 lg:px-13 lg:py-14">
			<h2 className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">Document</h2>
			<p className="mt-1 text-[12px] lg:text-[14px]">This professional can be assigned to patients.</p>

			<DropZone.Root unstyled={true} initialFiles={certificate} className="mt-6">
				<DropZone.FileList unstyled={true}>
					{(ctx) => (
						<DropZone.FileItem
							key={ctx.fileState.id}
							fileState={ctx.fileState}
							unstyled={true}
							className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
						>
							<div className="flex items-center gap-3">
								<DropZone.FileItemPreview
									unstyled={true}
									renderPreview={false}
									className="shrink-0 rounded-[8px] bg-crediblis-green-light p-1.5"
								>
									<IconBox
										icon="lucide:file-text"
										className="size-5 text-crediblis-green-normal lg:size-6"
									/>
								</DropZone.FileItemPreview>
								<DropZone.FileItemMetadata
									unstyled={true}
									className="flex flex-wrap items-baseline gap-x-1 text-[12px]
										text-crediblis-black lg:text-[14px]"
									classNames={{
										name: "text-[12px] font-normal lg:text-[14px]",
										size: "text-[12px] text-crediblis-black lowercase lg:text-[14px]",
									}}
								/>
							</div>

							<div className="flex gap-4">
								<a
									href={certificate.url}
									target="_blank"
									rel="noreferrer"
									className="grid h-10 place-items-center rounded-[12px] bg-crediblis-surface-98
										px-6 text-[12px] text-crediblis-grey-dark-hover lg:h-12 lg:text-[14px]"
								>
									View
								</a>
								<a
									href={certificate.url}
									download={certificate.name}
									aria-label={`Download ${certificate.name}`}
									className="grid h-10 place-items-center rounded-[12px] bg-crediblis-surface-98
										px-6 text-crediblis-grey-dark-hover lg:h-12"
								>
									<IconBox icon="lucide:download" className="size-4" />
								</a>
							</div>
						</DropZone.FileItem>
					)}
				</DropZone.FileList>
			</DropZone.Root>
		</section>
	);
}

function ApplicationReviewActions(props: ProfessionalProps) {
	const { professional } = props;

	const navigate = Route.useNavigate();

	const approveMutationResult = useMutation(approveProfessionalMutation());
	const rejectMutationResult = useMutation(rejectProfessionalMutation());

	const isBusy = approveMutationResult.isPending || rejectMutationResult.isPending;

	return (
		<div className="mt-4 flex gap-6 lg:mt-7">
			<Button
				size="none"
				isLoading={approveMutationResult.isPending}
				isDisabled={isBusy}
				className="h-12 px-6 text-[12px] font-normal lg:text-[14px]"
				onClick={() =>
					approveMutationResult.mutate(professional.id, {
						onSuccess: () => toast.success(`${professional.fullName} has been approved`),
					})
				}
			>
				Approve
			</Button>

			<Button
				theme="none"
				size="none"
				isLoading={rejectMutationResult.isPending}
				isDisabled={isBusy}
				className="h-12 bg-crediblis-red-light px-6 text-[12px] font-normal text-crediblis-red
					lg:text-[14px]"
				onClick={() =>
					rejectMutationResult.mutate(professional.id, {
						onSuccess: () => {
							toast.success(`${professional.fullName}'s application has been rejected`);
							void navigate({ replace: true, ...professionalsTabLinkOptions });
						},
					})
				}
			>
				Reject
			</Button>
		</div>
	);
}
