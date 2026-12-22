import adapter from '@sveltejs/adapter-static'
export default {
  kit: {
    prerender: {
      handleUnseenRoutes({ routes, message }) {
        if (routes.some((route) => route !== '/media/[...file]')) throw Error(message)
      },
    },
    adapter: adapter(),
    paths: { relative: false },
  },
}
