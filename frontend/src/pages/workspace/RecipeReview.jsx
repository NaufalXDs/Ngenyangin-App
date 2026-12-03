import React, { useState, useEffect, useMemo } from "react";
import {
  Button,
  Card,
  Alert,
  RecipeCard,
  RecipeDetailDrawer,
  RecipeCardSkeleton,
} from "@/components";
import { getPendingRecipes, moderateRecipe } from "@/services/api.js";
import {
  FaClipboardList,
  FaMagnifyingGlass,
  FaClipboardCheck,
} from "react-icons/fa6";

export default function RecipeReview() {
  const [pendingRecipes, setPendingRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);

  const fetchPendingRecipes = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getPendingRecipes();
      setPendingRecipes(data);
    } catch (err) {
      setError(err.message || "Failed to load review queue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingRecipes();
  }, []);

  const handleApprove = async (id) => {
    try {
      setError("");
      await moderateRecipe(id, { status: "APPROVED" });
      setSuccess("Recipe approved");
      fetchPendingRecipes();
    } catch (err) {
      setError(err.message || "Failed to approve recipe");
      throw err;
    }
  };

  const handleReject = async (id, reason) => {
    try {
      setError("");
      await moderateRecipe(id, { status: "REJECTED", rejectionReason: reason });
      setSuccess("Recipe rejected");
      fetchPendingRecipes();
    } catch (err) {
      setError(err.message || "Failed to reject recipe");
      throw err;
    }
  };

  const openReview = (recipe) => {
    setSelectedRecipe(recipe);
    setIsDetailDrawerOpen(true);
  };

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pendingRecipes
      .filter(
        (recipe) =>
          !q ||
          recipe.title?.toLowerCase().includes(q) ||
          recipe.author?.name?.toLowerCase().includes(q) ||
          recipe.category?.toLowerCase().includes(q),
      )
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [pendingRecipes, searchQuery]);

  const queueCount = pendingRecipes.length;
  const queueIsEmpty = !loading && queueCount === 0;

  return (
    <div className="space-y-6">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess("")}
        />
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary text-primary-foreground rounded-xl shadow-xs">
            <FaClipboardList size={24} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Recipe review queue
            </h1>
            <p className="text-sm text-muted-foreground">
              {loading
                ? "Loading queue..."
                : queueCount === 0
                  ? "No recipes waiting for moderation"
                  : `${queueCount} ${queueCount === 1 ? "recipe" : "recipes"} waiting for moderation, oldest first`}
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <FaMagnifyingGlass
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={14}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, author, category..."
            aria-label="Search pending recipes by title, author, or category"
            className="w-full rounded-[10px] border border-border bg-card pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(6)].map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredRecipes.length === 0 ? (
        <Card>
          <div className="text-center py-12 space-y-4">
            <p className="text-base font-medium text-foreground">
              {queueIsEmpty
                ? "You're all caught up."
                : "No pending recipes match your search."}
            </p>
            <p className="text-sm text-muted-foreground">
              {queueIsEmpty
                ? "New submissions will show up here for review."
                : "Try a different keyword or clear the search."}
            </p>
            {!queueIsEmpty && (
              <Button
                variant="outline"
                size="md"
                onClick={() => setSearchQuery("")}
              >
                Clear search
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              showStatus={false}
              showAuthor
              dateMode="relative"
              showPublicLink={false}
              actions={
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => openReview(recipe)}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-sm"
                >
                  <FaClipboardCheck size={13} aria-hidden="true" />
                  <span>Review recipe</span>
                </Button>
              }
            />
          ))}
        </div>
      )}

      <RecipeDetailDrawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        recipe={selectedRecipe}
        showModeration={true}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
