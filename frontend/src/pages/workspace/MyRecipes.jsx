import React, { useState, useEffect, useMemo } from "react";
import {
  Button,
  Card,
  RecipeCard,
  RecipeCreateDrawer,
  RecipeEditDrawer,
  RecipeDetailDrawer,
  RecipeDeleteModal,
  RecipeCardSkeleton,
  Alert,
} from "@/components";
import { getMyRecipes, deleteRecipe } from "@/services/api.js";
import { FaBookOpenReader, FaPlus, FaMagnifyingGlass } from "react-icons/fa6";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [selectedEditRecipe, setSelectedEditRecipe] = useState(null);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDeleteRecipe, setSelectedDeleteRecipe] = useState(null);

  const fetchMyRecipes = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getMyRecipes();
      setRecipes(data);
    } catch (err) {
      setError(err.message || "Failed to load my recipes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRecipes();
  }, []);

  const handleDeleteRecipe = async (recipeId) => {
    await deleteRecipe(recipeId);
    setSuccess("Recipe deleted successfully");
    fetchMyRecipes();
  };

  const openView = (recipe) => {
    setSelectedRecipe(recipe);
    setIsDetailDrawerOpen(true);
  };
  const openEdit = (recipe) => {
    setSelectedEditRecipe(recipe);
    setIsEditDrawerOpen(true);
  };
  const openDelete = (recipe) => {
    setSelectedDeleteRecipe(recipe);
    setIsDeleteModalOpen(true);
  };

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recipes;
    return recipes.filter(
      (recipe) =>
        recipe.title?.toLowerCase().includes(q) ||
        recipe.category?.toLowerCase().includes(q) ||
        recipe.description?.toLowerCase().includes(q),
    );
  }, [recipes, searchQuery]);

  const hasNoRecipesAtAll = !loading && recipes.length === 0;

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
            <FaBookOpenReader size={24} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Recipes</h1>
            <p className="text-sm text-muted-foreground">
              Manage your submitted recipes and track their moderation status.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-72">
            <FaMagnifyingGlass
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={14}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search my recipes..."
              aria-label="Search my recipes"
              className="w-full rounded-[10px] border border-border bg-card pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            />
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => setIsCreateDrawerOpen(true)}
            className="w-full sm:w-auto shrink-0"
          >
            <FaPlus className="mr-1.5" aria-hidden="true" /> Create new recipe
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredRecipes.length === 0 ? (
        <Card>
          <div className="text-center py-12 space-y-4">
            <p className="text-base font-medium text-foreground">
              {hasNoRecipesAtAll
                ? "You haven't submitted any recipes yet."
                : "No recipes match your search."}
            </p>
            <p className="text-sm text-muted-foreground">
              {hasNoRecipesAtAll
                ? "Create your first recipe and it will appear here for review."
                : "Try a different keyword or clear the search."}
            </p>
            {hasNoRecipesAtAll ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsCreateDrawerOpen(true)}
              >
                <FaPlus className="mr-1.5" aria-hidden="true" /> Create new
                recipe
              </Button>
            ) : (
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onView={openView}
              onEdit={openEdit}
              onDelete={openDelete}
            />
          ))}
        </div>
      )}

      <RecipeCreateDrawer
        isOpen={isCreateDrawerOpen}
        onClose={() => setIsCreateDrawerOpen(false)}
        onSuccess={fetchMyRecipes}
      />

      <RecipeEditDrawer
        isOpen={isEditDrawerOpen}
        onClose={() => setIsEditDrawerOpen(false)}
        onSuccess={fetchMyRecipes}
        recipe={selectedEditRecipe}
      />

      <RecipeDetailDrawer
        isOpen={isDetailDrawerOpen}
        onClose={() => setIsDetailDrawerOpen(false)}
        recipe={selectedRecipe}
      />

      <RecipeDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        recipe={selectedDeleteRecipe}
        onDelete={handleDeleteRecipe}
      />
    </div>
  );
}
