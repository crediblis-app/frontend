import { TabsAnimated } from "@/components/animated/ui";

export function DashboardTabsList(props: { children: React.ReactNode }) {
	const { children } = props;

	return (
		<TabsAnimated.List
			className="h-auto w-full scrollbar-none justify-start gap-4 overflow-x-auto rounded-none
				bg-transparent p-0 lg:gap-9"
			classNames={{
				highlight: "top-auto bottom-0 h-1 rounded-none border-0 bg-crediblis-teal-normal shadow-none",
			}}
		>
			{children}
		</TabsAnimated.List>
	);
}

export function DashboardTabsTrigger(props: { children: React.ReactNode; value: string }) {
	const { children, value } = props;

	return (
		<TabsAnimated.Trigger
			value={value}
			className="h-auto rounded-none px-0 pt-0 pb-2 text-[14px] font-normal text-crediblis-grey-normal
				data-[state=active]:text-crediblis-grey-dark-hover lg:text-[16px]"
			classNames={{ highlight: "flex-none" }}
		>
			{children}
		</TabsAnimated.Trigger>
	);
}
