import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_USER, INITIAL_CLAIMS, PIC_REJECT_NOTE } from '../data/mockData';

const STORAGE_KEY = 'eclaim_validator_portal_state_v8';
const LEGACY_STORAGE_KEYS = [
  'eclaim_validator_portal_state_v7',
  'eclaim_validator_portal_state_v6',
  'eclaim_validator_portal_state_v5',
  'eclaim_validator_portal_state_v4',
  'eclaim_validator_portal_state_v3',
];

const PortalContext = createContext(null);

function mergeWithInitialClaims(savedClaims) {
  if (!Array.isArray(savedClaims)) return INITIAL_CLAIMS;
  const savedById = new Map(savedClaims.map((c) => [c.id, c]));
  return INITIAL_CLAIMS.map((base) => {
    const prev = savedById.get(base.id);
    if (!prev) return base;
    return {
      ...base,
      status: prev.status ?? base.status,
      validationResult:
        prev.validationResult !== undefined
          ? prev.validationResult
          : base.validationResult,
      validatedDate: prev.validatedDate ?? base.validatedDate,
      remarks: prev.remarks ?? base.remarks,
      spkSent: prev.spkSent ?? base.spkSent,
      spkSentAt: prev.spkSentAt ?? base.spkSentAt,
    };
  });
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.claims)) {
        return {
          ...parsed,
          claims: mergeWithInitialClaims(parsed.claims),
        };
      }
    }

    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
        if (legacy) {
          return {
            isAuthenticated: legacy.isAuthenticated ?? false,
            rememberMe: legacy.rememberMe ?? true,
            claims: INITIAL_CLAIMS,
          };
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function PortalProvider({ children }) {
  const saved = useMemo(() => loadInitialState(), []);

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => saved?.isAuthenticated ?? false
  );
  const [rememberMe, setRememberMe] = useState(
    () => saved?.rememberMe ?? true
  );
  const [claims, setClaims] = useState(
    () => saved?.claims ?? INITIAL_CLAIMS
  );
  const [newTaskFilter, setNewTaskFilter] = useState('all'); // 'all' | 'onlyNew' | 'onlyReject'
  const [newTaskSearch, setNewTaskSearch] = useState('');
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isAuthenticated,
          rememberMe,
          claims,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [isAuthenticated, rememberMe, claims]);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logoutAndReset = () => {
    setIsAuthenticated(false);
    setClaims(INITIAL_CLAIMS);
    setNewTaskFilter('all');
    setNewTaskSearch('');
    setActiveModal(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const openClaimForReview = (claimId) => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        if (
          claim.status === 'NEW' ||
          claim.status === 'REJECT' ||
          claim.status === 'REVISE'
        ) {
          return { ...claim, status: 'IN PROGRESS' };
        }
        return claim;
      })
    );
  };

  const markClaimValid = (claimId) => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        return {
          ...claim,
          status: 'VALID',
          validationResult: 'VALID',
          validatedDate: '22 Agustus 2026',
          remarks: 'Dokumen lengkap dan sesuai.',
        };
      })
    );
  };

  const markClaimNotValid = (claimId, remarks) => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        return {
          ...claim,
          status: 'NOT VALID',
          validationResult: 'NOT VALID',
          validatedDate: '22 Agustus 2026',
          remarks: remarks || 'Dokumen pendukung belum lengkap.',
        };
      })
    );
  };

  const markClaimRevise = (claimId, remarks, targetStatus = 'CUSTOMER REVISE') => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        return {
          ...claim,
          status: targetStatus,
          validationResult: null,
          validatedDate: '—',
          remarks: remarks || 'Validator meminta revisi data dan foto kerusakan.',
        };
      })
    );
  };

  const applyPicDecision = (claimId, decision) => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        if (decision === 'APPROVED') {
          return {
            ...claim,
            status: 'APPROVED',
            validationResult: 'VALID',
            validatedDate:
              claim.validatedDate === '—' ? '22 Agustus 2026' : claim.validatedDate,
          };
        }
        return {
          ...claim,
          status: 'REVISE',
          validationResult: null,
          validatedDate: '—',
          remarks: `PIC: ${PIC_REJECT_NOTE}`,
        };
      })
    );
  };

  const sendSpkClaims = (claimIds) => {
    const idSet = new Set(claimIds);
    const timestamp = '22 Agustus 2026';
    setClaims((prev) =>
      prev.map((claim) =>
        idSet.has(claim.id)
          ? { ...claim, spkSent: true, spkSentAt: timestamp }
          : claim
      )
    );
  };

  const counts = useMemo(() => {
    const total = claims.length;
    const newCount = claims.filter((c) => c.status === 'NEW').length;
    const inProgressCount = claims.filter((c) => c.status === 'IN PROGRESS').length;
    const reviseCount = claims.filter(
      (c) => c.status === 'REVISE' || c.status === 'REJECT'
    ).length;
    const customerReviseCount = claims.filter(
      (c) => c.status === 'CUSTOMER REVISE'
    ).length;
    const validCount = claims.filter(
      (c) => c.status === 'VALID' || c.status === 'APPROVED'
    ).length;
    const notValidCount = claims.filter((c) => c.status === 'NOT VALID').length;
    const approvedCount = claims.filter((c) => c.status === 'APPROVED').length;
    return {
      total,
      newCount,
      inProgressCount,
      reviseCount,
      customerReviseCount,
      validCount,
      notValidCount,
      approvedCount,
    };
  }, [claims]);

  const value = {
    user: DEMO_USER,
    isAuthenticated,
    rememberMe,
    setRememberMe,
    claims,
    counts,
    newTaskFilter,
    setNewTaskFilter,
    newTaskSearch,
    setNewTaskSearch,
    activeModal,
    openModal: (type, payload = null) => setActiveModal({ type, payload }),
    closeModal: () => setActiveModal(null),
    login,
    logoutAndReset,
    openClaimForReview,
    markClaimValid,
    markClaimNotValid,
    markClaimRevise,
    applyPicDecision,
    sendSpkClaims,
  };

  return (
    <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}
