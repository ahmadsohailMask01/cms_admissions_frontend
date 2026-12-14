function submodule(id, label, pathPrefixes) {
  return { id, label, pathPrefixes };
}

export const SUPPORT_MODULE_CATALOGS = {
  lms: {
    applicationId: 'lms',
    moduleId: 'lms',
    moduleLabel: 'LMS',
    submodules: [
      submodule('admissions_dashboard', 'Admissions - Admin Dashboard', ['/admin-dashboard', '/dashboard']),
      submodule('admissions_campus', 'Admissions - Campus Setup', ['/campus']),
      submodule('admissions_faculty', 'Admissions - Faculty Setup', ['/faculty']),
      submodule('admissions_department', 'Admissions - Department Setup', ['/department']),
      submodule('admissions_committee', 'Admissions - Committee Setup', ['/Committee', '/committee']),
      submodule('admissions_programs', 'Admissions - Programs Setup', ['/programs', '/assign-programs']),
      submodule('admissions_quota', 'Admissions - Quota Management', ['/quota']),
      submodule('admissions_batch', 'Admissions - Session Management', ['/batch']),
      submodule('admissions_campaign', 'Admissions - Campaign Management', ['/campaign']),
      submodule('admissions_drafts', 'Admissions - Draft Management', [
        '/admission_draft_structures',
        '/application_drafts',
      ]),
      submodule('admissions_applications', 'Admissions - Applications Management', [
        '/manage_applications',
        '/search_applications',
        '/upload-selection-list',
        '/review_applications',
        '/Medical_Certificate',
        '/viewmedicalcertificate',
        '/merit_lists_templates',
        '/merit_lists',
        '/bulk_merit_list',
        '/selected_applications',
        '/admission_cancel',
        '/export_applications',
        '/view-application',
        '/view-application-two',
        '/view-admission-form',
        '/view-application-form',
        '/get-applications',
        '/modified-application',
      ]),
      submodule('admissions_entry_tests', 'Admissions - Entry Tests', [
        '/entry_tests',
        '/test_results_entry',
        '/test-slip',
      ]),
      submodule('admissions_fee', 'Admissions - Fee Management', [
        '/fee_structure',
        '/pos_vouchers',
        '/preview-voucher',
        '/fee-voucher',
      ]),
      submodule('admissions_fine', 'Admissions - Fine Management', ['/fine-management']),
      submodule('admissions_reports', 'Admissions - Reports', [
        '/admission_summary_report',
        '/transferred_applications',
        '/test_candidate_report',
        '/user_login_report',
        '/allowed_applicant_report',
        '/fee_collection_report',
      ]),
      submodule('admissions_student_portal', 'Admissions - Student Portal', [
        '/student-dashboard',
        '/student-dashboard-degrees',
        '/student-dashboard-applications',
        '/pcsir-application-form',
        '/student-dashboard-view-application',
        '/student-application-form',
        '/student-application-resubmit-form',
        '/apply-degree',
        '/start-application-form',
      ]),
      submodule('admissions_general', 'Admissions', ['/']),
    ],
  },
};

// Aliases mapped to LMS
SUPPORT_MODULE_CATALOGS.admissions = SUPPORT_MODULE_CATALOGS.lms;
SUPPORT_MODULE_CATALOGS['admission-system'] = SUPPORT_MODULE_CATALOGS.lms;
SUPPORT_MODULE_CATALOGS['pcsir-admissions'] = SUPPORT_MODULE_CATALOGS.lms;

export function getModuleCatalog(sourceApplication) {
  const key = String(sourceApplication || 'lms').toLowerCase().trim();
  return SUPPORT_MODULE_CATALOGS[key] || SUPPORT_MODULE_CATALOGS.lms;
}

export function resolveModuleContext(sourceApplication = 'lms', pathname = '/') {
  const catalog = getModuleCatalog(sourceApplication);
  const path = (pathname || '/').split('?')[0] || '/';

  if (!catalog) {
    return {
      applicationId: 'lms',
      moduleId: 'lms',
      moduleLabel: 'LMS',
      submoduleId: 'admissions_general',
      submoduleLabel: 'Admissions',
      sourcePath: path,
      submodules: [{ id: 'admissions_general', label: 'Admissions', pathPrefixes: ['/'] }],
      detectedFromPath: false,
    };
  }

  const ranked = [...catalog.submodules]
    .map((item) => {
      const matchedPrefix = (item.pathPrefixes || [])
        .filter((prefix) => {
          if (prefix === '/') return path === '/' || path === '';
          return path === prefix || path.startsWith(`${prefix}/`);
        })
        .sort((a, b) => b.length - a.length)[0];
      return { item, score: matchedPrefix ? matchedPrefix.length : -1 };
    })
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score);

  const selected =
    ranked[0]?.item ||
    catalog.submodules.find((s) => s.id === 'admissions_general') ||
    catalog.submodules[0];

  return {
    applicationId: catalog.applicationId,
    moduleId: catalog.moduleId,
    moduleLabel: catalog.moduleLabel,
    submoduleId: selected.id,
    submoduleLabel: selected.label,
    sourcePath: path,
    submodules: catalog.submodules,
    detectedFromPath: ranked.length > 0 && ranked[0].item.id !== 'admissions_general',
  };
}
