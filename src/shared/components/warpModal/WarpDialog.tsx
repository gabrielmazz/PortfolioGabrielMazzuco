import type { ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'

import './warp-dialog.css'

export const WarpDialog = Dialog.Root
export const WarpDialogTrigger = Dialog.Trigger
export const WarpDialogDescription = Dialog.Description

type WarpDialogContentProps = {
	title: ReactNode
	children: ReactNode
}

export function WarpDialogContent({ title, children }: WarpDialogContentProps) {
	return (
		<Dialog.Portal>
			<Dialog.Backdrop className="warp-dialog__backdrop" />
			<Dialog.Viewport className="warp-dialog__viewport">
				<Dialog.Popup className="warp-dialog__popup">
					<Dialog.Title className="warp-dialog__title">{title}</Dialog.Title>
					{children}
					<Dialog.Close className="warp-dialog__accessible-close">
						Fechar modal
					</Dialog.Close>
				</Dialog.Popup>
			</Dialog.Viewport>
		</Dialog.Portal>
	)
}
