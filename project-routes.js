/**
 * Project slug (URL) ↔ internal data-project id
 */
window.projectRoutes = {
    bySlug: {
        brainogram: { id: 'brain', index: '01', stores: false, webShotsTitle: null },
        'bank-of-jordan': { id: 'bank', index: '02', stores: false, webShotsTitle: null, external: 'https://bankofjordan.com/' },
        'crm-application': { id: 'crm', index: '03', stores: false, webShotsTitle: null },
        bookly: { id: 'bookly', index: '04', stores: false, webShotsTitle: null },
        pulse: { id: 'pulse', index: '05', stores: false, webShotsTitle: null },
        haven: { id: 'haven', index: '06', stores: false, webShotsTitle: null },
        orbit: { id: 'orbit', index: '07', stores: false, webShotsTitle: 'projects.screenshotsDashboard' },
        'black-iris': { id: 'black', index: '08', stores: { android: 'https://play.google.com/store/apps/details?id=com.blackiris.app' }, webShotsTitle: 'projects.screenshotsDashboard' },
        vyro: { id: 'vyro', index: '09', stores: false, webShotsTitle: 'projects.screenshotsDashboard' },
        medora: { id: 'medora', index: '10', stores: false, webShotsTitle: null },
        nova: { id: 'nova', index: '11', stores: false, webShotsTitle: null },
        driveon: { id: 'driveon', index: '12', stores: false, webShotsTitle: null },
        taxik: { id: 'taxi', index: '13', stores: false, webShotsTitle: null },
        'expert-world': { id: 'expert', index: '14', stores: { android: 'https://play.google.com/store/apps/details?id=com.expertsworldmarketing.app', ios: 'https://apps.apple.com/us/app/experts-world/id6670723134' }, webShotsTitle: null },
        gamecard: { id: 'game', index: '15', stores: { android: 'https://play.google.com/store/apps/details?id=fun.gamecard.gamecard' }, webShotsTitle: null },
        'elegant-flower': { id: 'flower', index: '16', stores: false, webShotsTitle: null },
        nicknamelab: { id: 'nick', index: '17', stores: false, webShotsTitle: null },
        masrafji: { id: 'masraf', index: '18', stores: false, webShotsTitle: null },
        washapp: { id: 'wash', index: '19', stores: false, webShotsTitle: null }
    }
};

window.projectRoutes.byId = Object.fromEntries(
    Object.entries(window.projectRoutes.bySlug).map(([slug, meta]) => [meta.id, { slug, ...meta }])
);

window.projectRoutes.getProjectPageUrl = function getProjectPageUrl(projectId) {
    const meta = window.projectRoutes.byId[projectId];
    if (!meta) return resolveSitePath('index.html#projects');
    return resolveSitePath('projects/' + meta.slug + '/');
};
