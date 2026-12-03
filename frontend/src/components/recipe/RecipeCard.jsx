import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaClock,
  FaUtensils,
  FaListCheck,
  FaEye,
  FaPen,
  FaTrashCan,
  FaUser,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import Card from "@/components/ui/Card.jsx";
import Button from "@/components/ui/Button.jsx";
import noPictureImg from "@/assets/nopicture.png";
import {
  MAX_VISIBLE_INGREDIENTS,
  parseIngredients,
  formatDate,
  timeAgo,
  STATUS_STYLES,
} from "@/lib/utils";

function CardImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showFallback = !src || failed;

  return (
    <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-muted border border-border">
      <img
        src={showFallback ? noPictureImg : src}
        alt={showFallback ? "" : alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={
          showFallback
            ? "absolute inset-0 h-full w-full object-contain p-10 opacity-30"
            : "absolute inset-0 h-full w-full object-cover object-center"
        }
      />
      {showFallback && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
          No photo
        </span>
      )}
    </div>
  );
}

export default function RecipeCard({
  recipe,
  actions,
  onView,
  onEdit,
  onDelete,
  viewLabel = "View details",
  showStatus = true,
  showAuthor = false,
  dateMode = "absolute",
  showPublicLink = true,
  showPreview = true,
}) {
  const status = STATUS_STYLES[recipe.status] || STATUS_STYLES.PENDING;
  const date = formatDate(recipe.createdAt);
  const ingredients = parseIngredients(recipe.ingredients);
  const visibleIngredients = ingredients.slice(0, MAX_VISIBLE_INGREDIENTS);
  const hiddenCount = ingredients.length - visibleIngredients.length;
  const authorName = recipe.author?.name || "Unknown author";

  const authorLabel = (
    <span className="flex items-center gap-1.5 min-w-0 text-xs text-muted-foreground">
      <FaUser size={11} aria-hidden="true" />
      <span className="truncate">
        By <span className="font-medium text-foreground">{authorName}</span>
      </span>
    </span>
  );

  const hasDefaultActions = onView || onEdit || onDelete;
  const defaultActions = hasDefaultActions && (
    <div
      className={`flex items-center gap-2 ${
        onDelete ? "justify-between" : "justify-end"
      }`}
    >
      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(recipe)}
          title="Delete recipe"
          aria-label={`Delete ${recipe.title}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-destructive hover:text-background transition hover:bg-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 hover:cursor-pointer"
        >
          <FaTrashCan size={14} aria-hidden="true" />
        </button>
      )}

      {(onEdit || onView) && (
        <div className="flex items-center gap-2">
          {onEdit && (
            <Button
              variant="outline"
              size="md"
              onClick={() => onEdit(recipe)}
              className="inline-flex items-center gap-1.5 text-sm"
            >
              <FaPen size={12} aria-hidden="true" />
              <span>Edit</span>
            </Button>
          )}
          {onView && (
            <Button
              variant="primary"
              size="md"
              onClick={() => onView(recipe)}
              className="inline-flex items-center gap-1.5 text-sm"
            >
              <FaEye size={13} aria-hidden="true" />
              <span>{viewLabel}</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );

  const actionArea = actions ?? defaultActions;

  return (
    <Card
      title={recipe.title}
      subtitle={
        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-primary/10 text-primary">
          {recipe.category || "Main Course"}
        </span>
      }
      headerAction={
        showPublicLink && recipe.slug ? (
          <Link
            to={`/recipe/${recipe.slug}`}
            title="Open public recipe page"
            aria-label={`Open public page for ${recipe.title}`}
            className="p-2 text-primary rounded-lg transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary flex items-center justify-center"
          >
            <FaArrowUpRightFromSquare size={14} aria-hidden="true" />
          </Link>
        ) : null
      }
      className="flex flex-col h-full"
      bodyClassName="flex-1 flex flex-col"
    >
      <div className="flex flex-1 flex-col gap-4 pt-1">
        <CardImage src={recipe.imageUrl} alt={recipe.title} />

        <div className="flex items-center justify-between gap-2">
          {showStatus ? (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${status.badge}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                aria-hidden="true"
              />
              {status.label}
            </span>
          ) : showAuthor ? (
            authorLabel
          ) : (
            <span />
          )}

          <time
            dateTime={recipe.createdAt}
            title={date.full}
            className="flex items-center gap-1.5 shrink-0 text-xs text-muted-foreground"
          >
            <FaClock size={11} aria-hidden="true" />
            {dateMode === "relative" ? (
              <>Submitted {timeAgo(recipe.createdAt)}</>
            ) : (
              <>
                <span className="sr-only">Created on </span>
                {date.short}
              </>
            )}
          </time>
        </div>

        {/* Kalau status dan author sama-sama tampil, author pindah ke baris sendiri */}
        {showStatus && showAuthor && authorLabel}

        {recipe.description && (
          <p className="text-sm text-foreground/80 line-clamp-2">
            {recipe.description}
          </p>
        )}

        {showPreview && (
          <div className="bg-muted/40 p-3 rounded-lg border border-border/50 space-y-3">
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-1.5">
                <FaUtensils
                  size={11}
                  className="text-primary"
                  aria-hidden="true"
                />
                Ingredients
              </h3>
              {ingredients.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5">
                  {visibleIngredients.map((item, i) => (
                    <li
                      key={`${item}-${i}`}
                      className="px-2 py-0.5 rounded-md bg-card border border-border text-xs text-foreground/90 max-w-full truncate"
                      title={item}
                    >
                      {item}
                    </li>
                  ))}
                  {hiddenCount > 0 && (
                    <li className="px-2 py-0.5 rounded-md bg-primary/10 text-xs font-medium text-primary">
                      +{hiddenCount} more
                    </li>
                  )}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No ingredients listed.
                </p>
              )}
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-1">
                <FaListCheck
                  size={11}
                  className="text-primary"
                  aria-hidden="true"
                />
                Instructions
              </h3>
              <p className="text-sm text-foreground/80 line-clamp-2">
                {recipe.instructions || "No instructions yet."}
              </p>
            </div>
          </div>
        )}

        {recipe.status === "REJECTED" && recipe.rejectionReason && (
          <div
            role="note"
            className="bg-rose-50 border border-rose-200 p-3 rounded-lg text-sm text-rose-900"
          >
            <strong className="block font-semibold mb-0.5">
              Rejection reason
            </strong>
            {recipe.rejectionReason}
          </div>
        )}

        {actionArea && (
          <div className="mt-auto pt-3 border-t border-border">
            {actionArea}
          </div>
        )}
      </div>
    </Card>
  );
}
