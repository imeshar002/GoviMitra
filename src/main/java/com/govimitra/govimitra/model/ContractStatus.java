package com.govimitra.govimitra.model;

public enum ContractStatus {
    PENDING,
    SIGNED,
    DELIVERED,
    FORCE_MAJEURE;

    public boolean canTransitionTo(ContractStatus target) {
        return switch (this) {
            case PENDING -> target == SIGNED || target == FORCE_MAJEURE;
            case SIGNED  -> target == DELIVERED || target == FORCE_MAJEURE;
            case DELIVERED    -> false;
            case FORCE_MAJEURE -> false;
        };
    }
}
