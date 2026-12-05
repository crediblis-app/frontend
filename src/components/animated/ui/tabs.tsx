import { Tabs as TabsPrimitive } from "@animate-ui/react/primitives/base-ui";
import { cnMerge } from "@/lib/utils/cn";

function TabsRoot(props: React.ComponentProps<typeof TabsPrimitive.Root>) {
	const { className, ...restOfProps } = props;

	return (
		<TabsPrimitive.Root
			data-slot="tabs-root"
			className={cnMerge("flex flex-col gap-2", className as string)}
			{...restOfProps}
		/>
	);
}

function TabList(props: React.ComponentProps<typeof TabsPrimitive.List>) {
	const { className, ...restOfProps } = props;

	return (
		<TabsPrimitive.List
			data-slot="tabs-list"
			className={cnMerge(
				`inline-flex h-9 w-fit items-center justify-center rounded-lg bg-shadcn-muted p-[3px]
				text-shadcn-muted-foreground`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function TabsTrigger(props: React.ComponentProps<typeof TabsPrimitive.Tab>) {
	const { className, ...restOfProps } = props;

	return (
		<TabsPrimitive.Tab
			data-slot="tabs-trigger"
			className={cnMerge(
				`inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border
				border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-shadcn-foreground
				transition-[color,box-shadow] focus-visible:border-shadcn-ring focus-visible:ring-[3px]
				focus-visible:ring-shadcn-ring/50 focus-visible:outline-1 focus-visible:outline-shadcn-ring
				disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none
				aria-disabled:opacity-50 dark:text-shadcn-muted-foreground data-active:bg-shadcn-background
				data-active:shadow-sm dark:data-active:border-shadcn-input dark:data-active:bg-shadcn-input/30
				dark:data-active:text-shadcn-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0
				[&_svg:not([class*='size-'])]:size-4`,
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function TabsContent(props: React.ComponentProps<typeof TabsPrimitive.Panel>) {
	const { className, ...restOfProps } = props;

	return (
		<TabsPrimitive.Panel
			data-slot="tabs-content"
			className={cnMerge("flex-1 outline-none", className as string)}
			{...restOfProps}
		/>
	);
}

export { TabsRoot as Root, TabList as List, TabsTrigger as Trigger, TabsContent as Content };
