import * as TabsPrimitive from "@animate-ui/react/primitives/tabs";
import { cnMerge } from "@/lib/utils/cn";

function TabsRoot(props: React.ComponentProps<typeof TabsPrimitive.Tabs>) {
	const { className, ...restOfProps } = props;

	return <TabsPrimitive.Tabs className={cnMerge("flex flex-col gap-2", className)} {...restOfProps} />;
}

function TabsList(
	props: React.ComponentProps<typeof TabsPrimitive.TabsList> & {
		classNames?: {
			highlight?: string;
			list?: string;
		};
	}
) {
	const { className, classNames, ...restOfProps } = props;

	return (
		<TabsPrimitive.TabsHighlight
			className={cnMerge(
				"absolute inset-0 z-0 rounded-md border border-transparent bg-shadcn-background shadow-sm",
				classNames?.highlight
			)}
		>
			<TabsPrimitive.TabsList
				className={cnMerge(
					`inline-flex h-9 w-fit items-center justify-center rounded-lg bg-shadcn-muted p-1
					text-shadcn-muted-foreground`,
					className,
					classNames?.list
				)}
				{...restOfProps}
			/>
		</TabsPrimitive.TabsHighlight>
	);
}

function TabsTrigger(
	props: React.ComponentProps<typeof TabsPrimitive.TabsTrigger> & {
		classNames?: {
			highlight?: string;
			trigger?: string;
		};
	}
) {
	const { className, classNames, ...restOfProps } = props;

	return (
		<TabsPrimitive.TabsHighlightItem
			value={restOfProps.value}
			className={cnMerge("flex-1", classNames?.highlight)}
		>
			<TabsPrimitive.TabsTrigger
				className={cnMerge(
					`inline-flex h-[calc(100%-1px)] w-full flex-1 items-center justify-center gap-1.5 rounded-md
					px-2 py-1 text-sm font-medium whitespace-nowrap text-shadcn-muted-foreground
					transition-colors duration-500 ease-in-out focus-visible:border-shadcn-ring
					focus-visible:ring-[3px] focus-visible:ring-shadcn-ring/50 focus-visible:outline-1
					focus-visible:outline-shadcn-ring disabled:pointer-events-none disabled:opacity-50
					data-[state=active]:text-shadcn-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0
					[&_svg:not([class*='size-'])]:size-4`,
					className,
					classNames?.trigger
				)}
				{...restOfProps}
			/>
		</TabsPrimitive.TabsHighlightItem>
	);
}

function TabsContentList(props: React.ComponentProps<typeof TabsPrimitive.TabsContents>) {
	return <TabsPrimitive.TabsContents {...props} />;
}

function TabsContent(props: React.ComponentProps<typeof TabsPrimitive.TabsContent>) {
	const { className, ...restOfProps } = props;

	return <TabsPrimitive.TabsContent className={cnMerge("outline-none", className)} {...restOfProps} />;
}

export {
	TabsRoot as Root,
	TabsList as List,
	TabsTrigger as Trigger,
	TabsContentList as ContentList,
	TabsContent as Content,
};
