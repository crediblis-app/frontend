import type { LinkOptions } from "@tanstack/react-router";
import { AvatarGroupAnimated, SidebarAnimated } from "@/components/animated/ui";
import { For, ForWithWrapper } from "@/components/common/for";
import { IconBox, type MoniconIconBoxProps } from "@/components/common/IconBox";
import { Logo } from "@/components/common/Logo";
import { NavLink } from "@/components/common/NavLink";
import { Avatar } from "@/components/ui";
import { cnMerge } from "@/lib/utils/cn";

export type DashboardNavItem = {
	bottomBarLabel?: string;
	hasUnread?: boolean;
	icon: MoniconIconBoxProps["icon"];
	label: string;
	linkOptions: LinkOptions;
};

export type DashboardUser = {
	initials: string;
	name: string;
};

type DashboardNavigationProps = {
	className?: string;
	items: readonly DashboardNavItem[];
};

export function DashboardSidebar(props: DashboardNavigationProps & { user: DashboardUser }) {
	const { className, items, user } = props;

	return (
		<SidebarAnimated.Provider
			className={cnMerge("sticky top-10 z-10 min-h-[unset] w-fit shrink-0 self-start", className)}
			sidebarWidth="300px"
			sidebarWidthIcon="88px"
			withMobileBreakpoint={false}
		>
			<SidebarAnimated.Root
				collapsible="icon"
				variant="sidebar-sticky"
				classNames={{
					container: `h-[calc(100svh-80px)] max-h-[928px] animate-slide-from-left
					group-data-[side=left]:border-r-0`,
					inner: `rounded-[16px] bg-crediblis-white px-9 pt-[56px] pb-[68px]
					text-crediblis-grey-dark-hover transition-[padding] duration-(--animate-ui-sidebar-duration)
					ease-(--animate-ui-sidebar-easing) group-data-[state=collapsed]:px-5`,
				}}
			>
				<DashboardSidebarHeader />

				<SidebarAnimated.Content className="mt-12 overflow-x-hidden">
					<DashboardSidebarMenu items={items} />
				</SidebarAnimated.Content>

				<SidebarAnimated.Footer className="p-0">
					<DashboardSidebarUser user={user} />
				</SidebarAnimated.Footer>
			</SidebarAnimated.Root>
		</SidebarAnimated.Provider>
	);
}

function DashboardSidebarHeader() {
	const { state } = SidebarAnimated.useSidebarContext();

	return (
		<SidebarAnimated.Header className="relative h-9 justify-center p-0">
			<span data-sidebar="logo" className="group-data-[state=collapsed]:hidden">
				<Logo className="text-[24px] whitespace-nowrap" />
			</span>

			<NavLink
				to="/"
				aria-label="Crediblis home"
				className="absolute inset-y-0 left-0 grid w-12 place-items-center text-[24px] font-semibold
					transition-[opacity,visibility] duration-(--animate-ui-sidebar-duration)
					ease-(--animate-ui-sidebar-easing) group-data-[state=expanded]:invisible
					group-data-[state=expanded]:opacity-0"
			>
				C
			</NavLink>

			<SidebarAnimated.Trigger
				unstyled={true}
				aria-label={state === "expanded" ? "Collapse sidebar" : "Expand sidebar"}
				className="absolute top-1/2 right-[-50px] grid size-7 -translate-y-1/2 place-items-center
					rounded-full bg-crediblis-white text-crediblis-grey-dark-hover opacity-0
					shadow-[0_2px_10px_hsl(214,13%,20%,0.12)] transition-[right,opacity,background-color,color]
					duration-(--animate-ui-sidebar-duration) ease-(--animate-ui-sidebar-easing)
					group-hover:opacity-100 group-data-[state=collapsed]:-right-8.5
					hover:bg-crediblis-teal-normal hover:text-crediblis-white focus-visible:opacity-100"
			>
				<IconBox
					icon="lucide:chevron-left"
					className="size-4 transition-transform duration-(--animate-ui-sidebar-duration)
						ease-(--animate-ui-sidebar-easing) group-data-[state=collapsed]:rotate-180"
				/>
			</SidebarAnimated.Trigger>
		</SidebarAnimated.Header>
	);
}

function DashboardSidebarMenu(props: Pick<DashboardNavigationProps, "items">) {
	const { items } = props;

	return (
		<SidebarAnimated.Menu className="gap-9">
			<For
				each={items}
				renderItem={(item) => (
					<SidebarAnimated.MenuItem key={item.label}>
						<DashboardSidebarLink item={item} />
					</SidebarAnimated.MenuItem>
				)}
			/>
		</SidebarAnimated.Menu>
	);
}

function DashboardSidebarLink(props: { item: DashboardNavItem }) {
	const { item } = props;

	return (
		<SidebarAnimated.MenuButton
			asChild={true}
			tooltip={item.label}
			classNames={{
				base: `h-12 gap-3 rounded-[8px] px-4 text-[20px] font-medium group-data-[state=collapsed]:px-3
				hover:bg-crediblis-grey-light data-[status=active]:bg-crediblis-teal-light
				data-[status=active]:text-crediblis-teal-normal`,
				tooltipArrow: "bg-crediblis-teal-normal fill-crediblis-teal-normal",
				tooltipContent: "bg-crediblis-teal-normal text-crediblis-white",
			}}
		>
			<NavLink {...item.linkOptions}>
				<NavItemIcon item={item} className="size-6" />
				<span className="whitespace-nowrap">{item.label}</span>
			</NavLink>
		</SidebarAnimated.MenuButton>
	);
}

// TODO - Show the session user once auth exists
function DashboardSidebarUser(props: { user: DashboardUser }) {
	const { user } = props;

	return (
		<div className="flex items-center gap-4">
			<AvatarGroupAnimated.Root sideOffset={10} translate="5%">
				<Avatar.Root className="size-12">
					<Avatar.Fallback className="bg-crediblis-teal-normal text-[16px] text-crediblis-white">
						{user.initials}
					</Avatar.Fallback>

					<AvatarGroupAnimated.Tooltip
						classNames={{
							arrow: "fill-crediblis-teal-normal",
							base: "bg-crediblis-teal-normal text-crediblis-white",
						}}
					>
						{user.name}
					</AvatarGroupAnimated.Tooltip>
				</Avatar.Root>
			</AvatarGroupAnimated.Root>

			<p
				data-sidebar="user-name"
				className="min-w-0 text-[20px] font-medium whitespace-nowrap
					group-data-[state=collapsed]:hidden"
			>
				{user.name}
			</p>
		</div>
	);
}

export function DashboardBottomBar(props: DashboardNavigationProps) {
	const { className, items } = props;

	return (
		<ForWithWrapper
			as="nav"
			className={cnMerge(
				`fixed inset-x-0 bottom-9 z-10 mx-auto flex h-[70px] w-fit items-center gap-9 rounded-[64px]
				border border-crediblis-white/80 bg-crediblis-white/65 px-[56px]
				shadow-[0_8px_32px_hsl(214,13%,20%,0.08)] backdrop-blur-xl backdrop-saturate-150`,
				className
			)}
			each={items}
			renderItem={(item) => (
				<NavLink
					key={item.label}
					{...item.linkOptions}
					className="flex flex-col items-center gap-1 text-[12px] text-crediblis-grey-dark-hover
						data-[status=active]:text-crediblis-teal-normal"
				>
					<NavItemIcon item={item} className="size-4" />
					<span>{item.bottomBarLabel ?? item.label}</span>
				</NavLink>
			)}
		/>
	);
}

function NavItemIcon(props: { className?: string; item: DashboardNavItem }) {
	const { className, item } = props;

	return (
		<span className="relative shrink-0">
			<IconBox icon={item.icon} className={className} />
			{item.hasUnread && (
				<span className="absolute top-0 right-0 size-1.5 rounded-full bg-crediblis-red" />
			)}
		</span>
	);
}
