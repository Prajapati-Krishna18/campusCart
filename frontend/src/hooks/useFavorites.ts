"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import type { Product } from "@/types/product";

const CLIENT_ID_STORAGE_KEY = "campuscart_client_id";

function getClientId(): string {
  if (typeof window === "undefined") return "";

  let clientId = window.localStorage.getItem(CLIENT_ID_STORAGE_KEY);
  if (!clientId) {
    clientId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `client-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(CLIENT_ID_STORAGE_KEY, clientId);
  }

  return clientId;
}

export function useFavorites() {
  const { user, loadingAuth } = useAuth();
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [favoritesError, setFavoritesError] = useState("");

  useEffect(() => {
    if (loadingAuth) {
      return;
    }

    let cancelled = false;

    async function loadFavorites() {
      if (!user) {
        if (!cancelled) {
          setFavorites([]);
          setFavoriteIds([]);
          setLoadingFavorites(false);
        }
        return;
      }

      const clientId = getClientId();
      if (!clientId) {
        if (!cancelled) {
          setLoadingFavorites(false);
        }
        return;
      }

      try {
        const response = await fetch(
          `/api/favorites?clientId=${encodeURIComponent(clientId)}`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load favorites");
        }

        if (!cancelled) {
          setFavorites(data.favorites || []);
          setFavoriteIds(data.favoriteIds || []);
        }
      } catch (err) {
        if (!cancelled) {
          setFavoritesError(
            err instanceof Error ? err.message : "Failed to load favorites"
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingFavorites(false);
        }
      }
    }

    loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [loadingAuth, user]);

  const isFavorite = useCallback(
    (productId: string) => Boolean(user) && favoriteIds.includes(productId),
    [favoriteIds, user]
  );

  const removeFavorite = useCallback(
    async (productId: string) => {
      if (!user) return;

      const clientId = getClientId();
      if (!clientId) return;

      setFavoritesError("");

      try {
        const response = await fetch(
          `/api/favorites?clientId=${encodeURIComponent(clientId)}&productId=${encodeURIComponent(productId)}`,
          { method: "DELETE" }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to remove favorite");
        }

        setFavoriteIds((prev) => prev.filter((id) => id !== productId));
        setFavorites((prev) => prev.filter((item) => item._id !== productId));
      } catch (err) {
        setFavoritesError(
          err instanceof Error ? err.message : "Failed to remove favorite"
        );
      }
    },
    [user]
  );

  const toggleFavorite = useCallback(
    async (productId: string) => {
      if (!user) return;

      const clientId = getClientId();
      if (!clientId) return;

      setFavoritesError("");

      if (favoriteIds.includes(productId)) {
        await removeFavorite(productId);
        return;
      }

      try {
        const response = await fetch("/api/favorites", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ clientId, productId }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to add favorite");
        }

        setFavoriteIds((prev) =>
          prev.includes(productId) ? prev : [...prev, productId]
        );
        if (data.product) {
          setFavorites((prev) =>
            prev.some((item) => item._id === productId)
              ? prev
              : [data.product as Product, ...prev]
          );
        }
      } catch (err) {
        setFavoritesError(
          err instanceof Error ? err.message : "Failed to add favorite"
        );
      }
    },
    [favoriteIds, removeFavorite, user]
  );

  return {
    favorites,
    favoriteIds,
    loadingFavorites,
    favoritesError,
    isFavorite,
    toggleFavorite,
    removeFavorite,
  };
}
