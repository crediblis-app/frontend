import type { LinkOptions } from "@tanstack/react-router";
import { AvatarGroupAnimated } from "@/components/animated/ui";
import { For, ForWithWrapper } from "@/components/common/for";
import { IconBox, type MoniconIconBoxProps } from "@/components/common/IconBox";
import { Logo } from "@/components/common/Logo";
import { NavLink } from "@/components/common/NavLink";
import { Avatar, Sidebar } from "@/components/ui";
import { cnMerge } from "@/lib/utils/cn";

export type DashboardNavItem = {
	hasUnread?: boolean;
	icon: MoniconIconBoxProps["icon"];
	label: string;
	linkOptions: LinkOptions;
};

type DashboardNavigationProps = {
	className?: string;
	items: readonly DashboardNavItem[];
};

export function DashboardSidebar(props: DashboardNavigationProps) {
	const { className, items } = props;

	return (
		<Sidebar.Provider
			className={cnMerge("sticky top-10 z-10 min-h-0 w-fit shrink-0 self-start", className)}
			sidebarWidth="300px"
			withMobileBreakpoint={false}
		>
			<Sidebar.Root
				collapsible="none"
				className="h-[calc(100svh-80px)] max-h-[928px] animate-slide-from-left rounded-[16px]
					bg-crediblis-white px-8 pt-14 pb-17 text-crediblis-grey-dark-hover"
			>
				<Sidebar.Header className="p-0">
					<Logo className="text-[24px]" />
				</Sidebar.Header>

				<Sidebar.Content className="mt-8">
					<DashboardSidebarMenu items={items} />
				</Sidebar.Content>

				<Sidebar.Footer className="p-0">
					<DashboardSidebarUser />
				</Sidebar.Footer>
			</Sidebar.Root>
		</Sidebar.Provider>
	);
}

function DashboardSidebarMenu(props: Pick<DashboardNavigationProps, "items">) {
	const { items } = props;

	return (
		<Sidebar.Menu className="gap-6.5">
			<For
				each={items}
				renderItem={(item) => (
					<Sidebar.MenuItem key={item.label}>
						<DashboardSidebarLink item={item} />
					</Sidebar.MenuItem>
				)}
			/>
		</Sidebar.Menu>
	);
}

function DashboardSidebarLink(props: { item: DashboardNavItem }) {
	const { item } = props;

	return (
		<Sidebar.MenuButton
			asChild={true}
			className="h-12 gap-3 rounded-[8px] px-4 text-[20px] hover:bg-crediblis-grey-light
				data-[status=active]:bg-crediblis-teal-light data-[status=active]:text-crediblis-teal-normal"
		>
			<NavLink {...item.linkOptions}>
				<NavItemIcon item={item} className="size-6" />
				<span>{item.label}</span>
			</NavLink>
		</Sidebar.MenuButton>
	);
}

// TODO - Show the session user once auth exists
function DashboardSidebarUser() {
	return (
		<div className="flex items-center gap-4">
			<AvatarGroupAnimated.Root sideOffset={10} translate="5%">
				<Avatar.Root className="size-12">
					<Avatar.Fallback className="bg-crediblis-teal-normal text-[16px] text-crediblis-white">
						CS
					</Avatar.Fallback>

					<AvatarGroupAnimated.Tooltip
						classNames={{
							arrow: "fill-crediblis-teal-normal",
							base: "bg-crediblis-teal-normal text-crediblis-white",
						}}
					>
						Clement Sarah
					</AvatarGroupAnimated.Tooltip>
				</Avatar.Root>
			</AvatarGroupAnimated.Root>

			<p className="text-[20px]">Clement Sarah</p>
		</div>
	);
}

export function DashboardBottomBar(props: DashboardNavigationProps) {
	const { className, items } = props;

	return (
		<ForWithWrapper
			as="nav"
			className={cnMerge(
				`fixed inset-x-0 bottom-6 z-10 mx-auto flex h-[68px] w-fit items-center gap-8 rounded-full
				border border-crediblis-white/70 bg-crediblis-white/65 px-12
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
					<NavItemIcon item={item} className="size-5" />
					<span>{item.label}</span>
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
