import { createFileRoute } from "@tanstack/react-router";
import { formatBytes } from "@zayne-labs/toolkit-core";
import { useState } from "react";
import { BackLink } from "@/components/common/BackLink";
import * as DropZoneInput from "@/components/common/DropZoneInput";
import { IconBox } from "@/components/common/IconBox";
import { NavLinkEphemeral } from "@/components/common/NavLink";
import { Show } from "@/components/common/show";
import { Button } from "@/components/ui";
import { DropZone } from "@/components/ui/drop-zone";
import { Main } from "@/pages/-components/Main";
import { getPatientRequest, REQUEST_STATUS } from "../../-constants/requests";
import { RequestDetails } from "../../../-components/RequestDetails";

export const Route = createFileRoute("/(protected)/dashboard/admin/requests/$requestId/")({
	component: AdminRequestDetailsPage,
	loader: ({ params }) => getPatientRequest(params.requestId),
});

function AdminRequestDetailsPage() {
	const request = Route.useLoaderData();

	// TODO - Replace with the accept-request mutation and refetched status once the backend exists
	const [status, setStatus] = useState(request.status);

	return (
		<Main className="gap-6">
			<BackLink to="/dashboard/admin/requests" />

			<RequestDetails request={request}>
				{status === REQUEST_STATUS.PENDING_APPROVAL && (
					<Button
						size="full-width"
						className="mt-8 lg:h-12 lg:w-fit"
						onClick={() => setStatus(REQUEST_STATUS.PENDING_PAYMENT)}
					>
						Accept Request
					</Button>
				)}
			</RequestDetails>

			{status === REQUEST_STATUS.PENDING_PAYMENT && <PaymentReceipt requestId={request.id} />}
		</Main>
	);
}

// TODO - Upload the receipt through `onUpload` once the backend endpoint exists
function PaymentReceipt(props: { requestId: string }) {
	const { requestId } = props;

	return (
		<DropZoneInput.Root
			as="section"
			unstyled={true}
			allowedFileTypes={["application/pdf", "image/jpeg", "image/png"]}
			maxFileSize={{ mb: 5 }}
			className="flex flex-col rounded-[24px] bg-crediblis-white px-7 py-10 lg:px-20 lg:py-11"
		>
			<DropZone.Input />

			<DropZone.Context>
				{({ actions, fileStateArray }) => {
					const receipt = fileStateArray[0];

					return (
						<Show.Root control="content">
							<Show.Content when={receipt?.status === "success" && receipt}>
								{(uploadedReceipt) => (
									<>
										<SectionHeading
											title="Document upload complete"
											description="The document has been successfully uploaded."
										/>

										<div className="mt-6 flex items-center justify-between gap-4">
											<p
												className="flex items-center gap-3 text-[14px] text-crediblis-black
													lg:text-[16px]"
											>
												<span className="rounded-[8px] bg-crediblis-green-light p-1.5">
													<IconBox
														icon="lucide:file-text"
														className="size-6 text-crediblis-green-normal"
													/>
												</span>
												{uploadedReceipt.file.name}{" "}
												{uploadedReceipt.file.size !== undefined
													&& formatBytes(uploadedReceipt.file.size, 1)}
											</p>

											<button
												type="button"
												aria-label="Remove receipt"
												onClick={() => actions.removeFile({ fileStateOrID: uploadedReceipt })}
											>
												<IconBox
													icon="lucide:x"
													className="size-6 text-crediblis-grey-dark-hover"
												/>
											</button>
										</div>

										<SectionHeading
											className="mt-6"
											title="What's next?"
											description="Assign a professional to review and handle this request."
										/>

										<NavLinkEphemeral
											to="/dashboard/admin/requests/$requestId/assign"
											params={{ requestId }}
										>
											<Button size="full-width" className="mt-8 lg:h-12 lg:w-fit">
												Assign a professional
											</Button>
										</NavLinkEphemeral>
									</>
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
									<p
										className="mt-4 flex items-center gap-1 text-[12px]
											text-crediblis-grey-dark-hover"
									>
										<IconBox
											icon="mingcute:loading-4-fill"
											className="size-4 animate-spin text-crediblis-green-normal"
										/>
										{receipt.progress}%
									</p>
								)}
							</Show.Fallback>
						</Show.Root>
					);
				}}
			</DropZone.Context>
		</DropZoneInput.Root>
	);
}

function SectionHeading(props: { className?: string; description: string; title: string }) {
	const { className, description, title } = props;

	return (
		<header className={className}>
			<h2 className="text-[16px] font-semibold lg:text-[20px] lg:font-medium">{title}</h2>
			<p className="mt-1 text-[14px] lg:text-[16px]">{description}</p>
		</header>
	);
}
