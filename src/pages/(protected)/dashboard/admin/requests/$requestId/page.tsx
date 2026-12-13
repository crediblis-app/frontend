import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { isFile } from "@zayne-labs/toolkit-type-helpers";
import { BackLink } from "@/components/common/BackLink";
import * as DropZoneInput from "@/components/common/DropZoneInput";
import { IconBox } from "@/components/common/IconBox";
import { NavLinkEphemeral } from "@/components/common/NavLink";
import { Show } from "@/components/common/show";
import { Button } from "@/components/ui";
import { DropZone } from "@/components/ui/drop-zone";
import { REQUEST_STATUS } from "@/lib/constants/requestStatus";
import {
	acceptPatientRequestMutation,
	uploadPaymentReceiptMutation,
} from "@/lib/react-query/mutationOptions";
import { patientRequestQuery } from "@/lib/react-query/queryOptions";
import { Main } from "@/pages/-components/Main";
import { RequestDetails } from "../../../-components/RequestDetails";

export const Route = createFileRoute("/(protected)/dashboard/admin/requests/$requestId/")({
	component: AdminRequestDetailsPage,
	loader: ({ context, params }) =>
		context.queryClient.query({ ...patientRequestQuery(params.requestId), staleTime: "static" }),
});

function AdminRequestDetailsPage() {
	const { requestId } = Route.useParams();

	const patientRequestQueryResult = useSuspenseQuery(patientRequestQuery(requestId));

	const acceptRequestMutationResult = useMutation(acceptPatientRequestMutation());

	return (
		<Main className="gap-6">
			<BackLink to="/dashboard/admin/requests" />

			<RequestDetails request={patientRequestQueryResult.data}>
				{patientRequestQueryResult.data.status === REQUEST_STATUS.PENDING_APPROVAL && (
					<Button
						size="full-width"
						className="mt-8 lg:h-12 lg:w-fit"
						isLoading={acceptRequestMutationResult.isPending}
						onClick={() => acceptRequestMutationResult.mutate(patientRequestQueryResult.data.id)}
					>
						Accept Request
					</Button>
				)}
			</RequestDetails>

			{patientRequestQueryResult.data.status === REQUEST_STATUS.PENDING_PAYMENT && (
				<PaymentReceipt requestId={patientRequestQueryResult.data.id} />
			)}
		</Main>
	);
}

function PaymentReceipt(props: { requestId: string }) {
	const { requestId } = props;

	const uploadReceiptMutationResult = useMutation(uploadPaymentReceiptMutation());

	return (
		<DropZoneInput.Root
			as="section"
			unstyled={true}
			allowedFileTypes={["application/pdf", "image/jpeg", "image/png"]}
			maxFileSize={{ mb: 5 }}
			onUpload={async ({ fileStateArray, onError, onSuccess }) => {
				const [receipt] = fileStateArray;

				if (!receipt || !isFile(receipt.file)) return;

				await uploadReceiptMutationResult
					.mutateAsync({ receipt: receipt.file, requestId })
					.then(() => onSuccess({ fileStateOrID: receipt }))
					.catch((error: unknown) => onError({ error, fileStateOrID: receipt }));
			}}
			className="flex flex-col rounded-[24px] bg-crediblis-white px-7 py-10 lg:px-20 lg:py-11"
		>
			<DropZone.Input />

			<DropZone.Context>
				{({ fileStateArray }) => {
					const receipt = fileStateArray[0];

					return (
						<Show.Root control="content">
							<Show.Content when={receipt?.status === "success" && receipt}>
								{(uploadedReceipt) => (
									<div className="flex flex-col gap-6">
										<SectionHeading
											title="Document upload complete"
											description="The document has been successfully uploaded."
										/>

										<DropZone.FileItem
											as="div"
											fileState={uploadedReceipt}
											className="flex items-center justify-between gap-4"
										>
											<div className="flex items-center gap-3">
												<DropZone.FileItemPreview
													renderPreview={false}
													className="rounded-[8px] bg-crediblis-green-light p-1.5"
												>
													<IconBox
														icon="lucide:file-text"
														className="size-6 text-crediblis-green-normal"
													/>
												</DropZone.FileItemPreview>

												<DropZone.FileItemMetadata
													className="text-[14px] text-crediblis-black lg:text-[16px]"
												>
													<DropZone.FileItemName as="span" />{" "}
													<DropZone.FileItemSize as="span" decimals={1} />
												</DropZone.FileItemMetadata>
											</div>

											<DropZone.FileItemDelete aria-label="Remove receipt">
												<IconBox
													icon="lucide:x"
													className="size-6 text-crediblis-grey-dark-hover"
												/>
											</DropZone.FileItemDelete>
										</DropZone.FileItem>

										<SectionHeading
											title="What's next?"
											description="Assign a professional to review and handle this request."
										/>

										<NavLinkEphemeral
											to="/dashboard/admin/requests/$requestId/assign"
											params={{ requestId }}
										>
											<Button size="full-width" className="mt-2 lg:h-12 lg:w-fit">
												Assign a professional
											</Button>
										</NavLinkEphemeral>
									</div>
								)}
							</Show.Content>

							<Show.Fallback>
								<h2 className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">
									Upload payment receipt
								</h2>

								<DropZone.Trigger
									className="mt-6 flex h-12 w-fit items-center gap-2 rounded-[12px] border
										border-crediblis-grey-light-hover bg-crediblis-surface-98 px-4 text-[14px]
										text-crediblis-grey-dark-hover"
								>
									<IconBox icon="lucide:upload" className="size-4" />
									Upload Receipt
								</DropZone.Trigger>

								{receipt?.status === "uploading" && (
									<DropZone.FileItem as="div" fileState={receipt} className="mt-4">
										<DropZone.FileItemProgress
											className="flex items-center gap-1 text-[12px]
												text-crediblis-grey-dark-hover"
										>
											{({ fileState }) => (
												<>
													<IconBox
														icon="mingcute:loading-4-fill"
														className="size-4 animate-spin text-crediblis-green-normal"
													/>
													{fileState.progress}%
												</>
											)}
										</DropZone.FileItemProgress>
									</DropZone.FileItem>
								)}
							</Show.Fallback>
						</Show.Root>
					);
				}}
			</DropZone.Context>
		</DropZoneInput.Root>
	);
}

function SectionHeading(props: { description: string; title: string }) {
	const { description, title } = props;

	return (
		<header>
			<h2 className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">{title}</h2>
			<p className="mt-1 text-[14px] lg:text-[16px]">{description}</p>
		</header>
	);
}
