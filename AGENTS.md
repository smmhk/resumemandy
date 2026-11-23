# Architecture

- Use the same ProjectsSection renderer for featured and other projects, selected through its featuredOnly prop, to preserve consistent project content and links without duplication.
- Keep optional initial thumbnail limits in ImageGallery while retaining all images in its lightbox, so collapsed galleries preserve full navigation.