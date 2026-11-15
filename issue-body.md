### Pre-flight Checks
- [x] I have searched existing issues and this is not a duplicate
- [x] I understand this issue needs status:approved before a PR can be opened

### Problem Description
The home page needs UI improvements to increase user engagement and ad revenue. Additionally, the site should be renamed from 'Quini 6 Estadísticas' to 'Info Quini 6' for branding.

### Proposed Solution
1. **Último sorteo section**: Increase ball size (~3-5x larger), make modality titles more prominent, add vertical spacing between modalities
2. **Sorteos recientes section**: Convert from grid cards to single column list with just draw number and date, each row linking to draw detail page to incentivize navigation
3. **Add ad slot**: Small ad placeholder between 'Último sorteo' and 'Sorteos recientes'
4. **Ver todos button**: Use proper Button component for better visibility
5. **Site rename**: Change 'Quini 6 Estadísticas' to 'Info Quini 6' across all configurations, layouts, components, PWA manifest, OG image, etc.

### Affected Area
UI/Frontend (Astro components, pages, layouts, styles)

### Alternatives Considered
- Keeping grid layout for recent draws (but single column drives more clicks)
- Not renaming (but new name is shorter and more memorable)

### Additional Context
This builds on the existing feature/modalities-vertical-stack branch which already has the vertical modality stack implemented.