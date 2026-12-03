import { collection, config, fields, singleton } from "@keystatic/core";

// Mesmo schema para os dois idiomas. O idioma vem da pasta.
const postSchema = {
  title: fields.slug({
    name: { label: "Title", validation: { isRequired: true } },
    slug: { label: "Slug", description: "Vira a URL: /blog/<slug>" },
  }),
  date: fields.date({
    label: "Date",
    description:
      "Data futura = post agendado; só aparece no site a partir desse dia.",
    defaultValue: { kind: "today" },
    validation: { isRequired: true },
  }),
  type: fields.select({
    label: "Type",
    options: [
      { label: "Post", value: "post" },
      { label: "Note / TIL", value: "note" },
      { label: "Reading", value: "reading" },
      { label: "Link", value: "link" },
      { label: "Personal", value: "personal" },
    ],
    defaultValue: "post",
  }),
  summary: fields.text({ label: "Summary", multiline: true }),
  tags: fields.array(
    fields.text({ label: "Tag", validation: { isRequired: true } }),
    {
      label: "Tags",
      itemLabel: (p) => p.value,
    },
  ),
  externalUrl: fields.url({
    label: "External URL",
    description: "Só para o tipo Link.",
  }),
  draft: fields.checkbox({ label: "Draft", defaultValue: true }),
  content: fields.markdoc({ label: "Content" }),
};

const sharedAvatar = "../assets/home/avatar.svg";

function photoField(folder: "home" | "about") {
  const photo = fields.image({
    label: "Photo",
    description: "Sem envio de foto, a página usa o avatar padrão.",
    directory: `src/assets/${folder}`,
    publicPath: `../assets/${folder}/`,
  });

  // O avatar é compartilhado pelas duas páginas e fica fora do ciclo de uploads do CMS.
  return {
    ...photo,
    filename(value, args) {
      return value === sharedAvatar ? undefined : photo.filename(value, args);
    },
    serialize(value, args) {
      return value === null
        ? { value: sharedAvatar, asset: undefined }
        : photo.serialize(value, args);
    },
  } satisfies typeof photo;
}

export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Felipe" },
    navigation: { Content: ["posts", "postsEn"], Pages: ["home", "about"] },
  },
  collections: {
    posts: collection({
      label: "Blog (pt-br)",
      slugField: "title",
      path: "src/content/posts/pt-br/*",
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["title", "date"],
      schema: postSchema,
    }),
    // Pronta para a fase 2. Posts em inglês ainda não geram rotas.
    postsEn: collection({
      label: "Blog (en)",
      slugField: "title",
      path: "src/content/posts/en/*",
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["title", "date"],
      schema: postSchema,
    }),
  },
  singletons: {
    home: singleton({
      label: "Home",
      path: "src/content/home",
      schema: {
        intro: fields.text({
          label: "Intro",
          description: "Use [texto](/blog) ou [texto](https://exemplo.com) para inserir links.",
          multiline: true,
          validation: { isRequired: true },
        }),
        now: fields.text({ label: "Now" }),
        photo: photoField("home"),
        fitnessDescription: fields.text({
          label: "Fitness description",
          multiline: true,
        }),
        stravaWidgetUrl: fields.url({
          label: "Strava Widget URL",
          description: 'src="..." do iframe gerado no Strava.',
        }),
      },
    }),
    about: singleton({
      label: "About / CV",
      path: "src/content/about",
      entryLayout: "content",
      format: { contentField: "bio" },
      schema: {
        photo: photoField("about"),
        currentFocus: fields.text({ label: "Current focus", multiline: true }),
        experience: fields.array(
          fields.object({
            company: fields.text({
              label: "Company",
              validation: { isRequired: true },
            }),
            role: fields.text({
              label: "Role",
              validation: { isRequired: true },
            }),
            location: fields.text({ label: "Location" }),
            start: fields.text({ label: "Start" }),
            end: fields.text({ label: "End", description: "Vazio = atual" }),
            description: fields.text({ label: "Description", multiline: true }),
          }),
          {
            label: "Experience",
            itemLabel: (p) =>
              `${p.fields.role.value} · ${p.fields.company.value}`,
          },
        ),
        education: fields.array(
          fields.object({
            institution: fields.text({
              label: "Institution",
              validation: { isRequired: true },
            }),
            degree: fields.text({ label: "Degree / course" }),
            start: fields.text({ label: "Start" }),
            end: fields.text({ label: "End" }),
          }),
          { label: "Education", itemLabel: (p) => p.fields.institution.value },
        ),
        skills: fields.array(
          fields.object({
            category: fields.text({
              label: "Category",
              validation: { isRequired: true },
            }),
            items: fields.array(
              fields.text({ label: "Skill", validation: { isRequired: true } }),
              {
                label: "Skills",
                itemLabel: (p) => p.value,
              },
            ),
          }),
          { label: "Skills", itemLabel: (p) => p.fields.category.value },
        ),
        contact: fields.object(
          {
            email: fields.text({ label: "E-mail" }),
            github: fields.url({ label: "GitHub" }),
            linkedin: fields.url({ label: "LinkedIn" }),
            x: fields.url({ label: "X" }),
          },
          { label: "Contact" },
        ),
        bio: fields.markdoc({ label: "Bio" }),
      },
    }),
  },
});
