import React, { useState } from "react";
import { Modal, Form, Button } from "@/components";
import { FaTriangleExclamation } from "react-icons/fa6";

export default function RecipeDeleteModal({
	isOpen,
	onClose,
	recipe,
	onDelete,
	loading = false,
}) {
	const [confirmInput, setConfirmInput] = useState("");
	const [error, setError] = useState("");

	if (!recipe) return null;

	const isMatch = confirmInput.trim() === recipe.title.trim();

	const handleDelete = async (e) => {
		e.preventDefault();
		if (!isMatch) {
			setError("Recipe title does not match. Please type the exact title to confirm.");
			return;
		}
		setError("");
		try {
			await onDelete(recipe.id);
			setConfirmInput("");
			onClose();
		} catch (err) {
			setError(err.message || "Failed to delete recipe");
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose} title="Delete Recipe">
			<form onSubmit={handleDelete} className="space-y-4">
				<div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-[10px] text-red-800 text-sm">
					<FaTriangleExclamation className="text-red-600 shrink-0 mt-0.5" size={18} />
					<div>
						<p className="font-semibold">Are you absolutely sure?</p>
						<p className="text-xs mt-1 text-red-700">
							This action cannot be undone. This will permanently delete your recipe &quot;{recipe.title}&quot;.
						</p>
					</div>
				</div>

				{error && (
					<p className="text-xs font-semibold text-red-600">{error}</p>
				)}

				<div>
					<label className="block text-xs font-semibold text-foreground mb-1.5">
						Please type <span className="font-bold text-foreground select-all bg-muted px-1.5 py-0.5 rounded">{recipe.title}</span> to confirm:
					</label>
					<Form
						id="confirmRecipeTitle"
						value={confirmInput}
						onChange={(e) => setConfirmInput(e.target.value)}
						placeholder="Type exact recipe title"
						required
					/>
				</div>

				<div className="flex items-center justify-end gap-3 pt-2">
					<Button
						type="button"
						variant="outline"
						size="md"
						onClick={() => {
							setConfirmInput("");
							setError("");
							onClose();
						}}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						variant="danger"
						size="md"
						loading={loading}
						disabled={!isMatch || loading}
					>
						Delete Recipe
					</Button>
				</div>
			</form>
		</Modal>
	);
}