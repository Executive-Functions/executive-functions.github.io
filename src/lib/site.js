export const brand = 'Executive ƒ(x)nctions'
export const sections = ['Projects', 'Portfolio', 'Blog', 'About']
/** @param {boolean} blog */
export const navigation = (blog) =>
  sections
    .filter((name) => blog || name !== 'Blog')
    .map((name) => ({ name, url: '/' + name.toLowerCase() + '/' }))
export const contact = ''
