import { tw } from "@zayne-labs/toolkit-core";
import { Toaster as Sonner } from "sonner";
import { IconBox } from "@/components/common/IconBox";
import { cnJoin } from "@/lib/utils/cn";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const toastIconDetails = {
	error: { className: tw`bg-crediblis-red`, icon: "lucide:triangle-exclamation-point" },
	info: { className: tw`bg-crediblis-teal-normal`, icon: "lucide:info" },
	success: { className: tw`bg-crediblis-green-normal`, icon: "lucide:check" },
} as const;

function ToastIcon(props: { type: keyof typeof toastIconDetails }) {
	const { type } = props;

	const { className, icon } = toastIconDetails[type];

	return (
		<span
			className={cnJoin(
				"grid size-8 shrink-0 place-items-center rounded-full text-crediblis-white",
				className
			)}
		>
			<IconBox icon={icon} className="size-4" />
		</span>
	);
}

const SonnerToaster = (props: ToasterProps) => {
	return (
		<Sonner
			closeButton={true}
			theme="light"
			// NOTE - Top so toasts don't cover the dashboard's mobile bottom bar
			position="top-right"
			icons={{
				close: <IconBox icon="lucide:x" className="size-4" />,
				error: <ToastIcon type="error" />,
				info: <ToastIcon type="info" />,
				success: <ToastIcon type="success" />,
			}}
			duration={4000}
			visibleToasts={3}
			toastOptions={{
				classNames: {
					actionButton: `ml-auto shrink-0 rounded-[60px] bg-crediblis-teal-normal px-4 py-2
					text-[12px] font-medium text-crediblis-white hover:bg-crediblis-teal-normal-hover`,
					closeButton: `absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center
					rounded-full text-crediblis-grey-normal hover:bg-crediblis-surface-97
					hover:text-crediblis-grey-dark-hover`,
					content: "flex min-w-0 flex-col gap-1",
					description: "text-[12px]/4.5 text-crediblis-grey-normal lg:text-[14px]/5",
					title: "text-[14px]/5 font-semibold text-crediblis-grey-dark-hover",
					toast: `flex w-[calc(100vw-32px)] items-center gap-3 rounded-[16px] border
					border-crediblis-grey-light bg-crediblis-white py-4 pr-12 pl-4 font-poppins shadow-lg
					shadow-crediblis-grey-dark-hover/10 sm:max-w-[380px]`,
				},
				unstyled: true,
			}}
			{...props}
		/>
	);
};

export { SonnerToaster };
