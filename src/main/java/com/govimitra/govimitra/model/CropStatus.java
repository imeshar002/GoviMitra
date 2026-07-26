package com.govimitra.govimitra.model;

public enum CropStatus {
    LISTED,
    HARVESTED,
    CONTRACTED,
    EXPIRED;

    public boolean canTransitionTo(CropStatus target) {
        return switch (this) {
            case LISTED -> target == HARVESTED || target == CONTRACTED || target == EXPIRED;
            case HARVESTED -> target == CONTRACTED || target == EXPIRED;
            case CONTRACTED -> false;
            case EXPIRED -> false;
        };
    }
}
