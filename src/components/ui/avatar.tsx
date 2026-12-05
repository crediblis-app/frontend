import { Avatar as AvatarPrimitive } from "@base-ui/react";
import { cnMerge } from "@/lib/utils/cn";

function AvatarRoot(props: React.ComponentProps<typeof AvatarPrimitive.Root>) {
	const { className, ...restOfProps } = props;
	return (
		<AvatarPrimitive.Root
			data-slot="avatar-root"
			className={cnMerge(
				"relative flex size-8 shrink-0 overflow-hidden rounded-full",
				className as string
			)}
			{...restOfProps}
		/>
	);
}

function AvatarImage(props: React.ComponentProps<typeof AvatarPrimitive.Image>) {
	const { className, ...restOfProps } = props;

	return (
		<AvatarPrimitive.Image
			data-slot="avatar-image"
			className={cnMerge("aspect-square size-full", className as string)}
			{...restOfProps}
		/>
	);
}

function AvatarFallback(props: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
	const { className, ...restOfProps } = props;

	return (
		<AvatarPrimitive.Fallback
			data-slot="avatar-fallback"
			className={cnMerge(
				"inline-flex size-full items-center justify-center rounded-full bg-shadcn-muted",
				className as string
			)}
			{...restOfProps}
		/>
	);
}

export { AvatarRoot as Root, AvatarImage as Image, AvatarFallback as Fallback };
