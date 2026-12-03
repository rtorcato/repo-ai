import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRouter, useRouter } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { routeTree } from './routeTree.gen'

// Module-level so the component identity is stable across renders. It reads
// the per-router QueryClient from router context, which keeps one client per
// SSR request instead of sharing a module-level singleton. InnerWrap (not
// Wrap) renders inside the router's context provider, so useRouter() works.
function QueryWrap({ children }: { children: ReactNode }) {
	const { queryClient } = useRouter().options.context as { queryClient: QueryClient }
	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

export function getRouter() {
	const queryClient = new QueryClient()
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		InnerWrap: QueryWrap,
	})
}

declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
