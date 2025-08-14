import sql from "../config/db.js";

export const getUserCreations = async (req, res) => {
  const { userId } = req.auth();
  const creations =
    await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC`;

  res.json({
    success: true,
    creations,
  });
  try {
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

export const getPublishedCreations = async (req, res) => {
  const creations =
    await sql`SELECT * FROM creations WHERE publish = true ORDER BY created_at DESC`;

  res.json({
    success: true,
    creations,
  });
  try {
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

export const toggleLikeCreation = async (req, res) => {
  const { userId } = req.auth();
  const { id } = req.body;

  const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

  if (!creation) {
    return res.json({
      success: false,
      message: "Creation not found",
    });
  }

  const currentLikes = creation.likes;
  const userIdStr = userId.toString();
  let updateLikes;
  let message;

  if (currentLikes.includes(userIdStr)) {
    updateLikes = currentLikes.filter((user) => user != userIdStr);
    message = "Creation Unliked";
  } else {
    updateLikes = [...currentLikes, userIdStr];
    message = "Creation Liked";
  }

  const formattedArray = `{${updateLikes.join(",")}}`;
  await sql`UPDATE creations SET likes=${formattedArray}::text[] WHERE id = ${id}`;

  res.json({
    success: true,
    message,
  });
  try {
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};
