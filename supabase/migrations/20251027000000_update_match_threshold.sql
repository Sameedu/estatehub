/*
  # Update Match Threshold to 70%

  Update the find_matches_for_user function to require 70% minimum compatibility
  instead of 50%.
*/

-- Drop and recreate the function with updated threshold
CREATE OR REPLACE FUNCTION find_matches_for_user(user_id_param uuid)
RETURNS TABLE (
  property_id uuid,
  match_score numeric,
  match_details jsonb
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id as property_id,
    calculate_match_score(up, p) as match_score,
    jsonb_build_object(
      'city_match', up.city = p.city,
      'type_match', up.property_type = p.type,
      'price_match', up.max_price IS NOT NULL AND p.price <= up.max_price,
      'bedrooms_match', up.bedrooms IS NOT NULL AND p.rooms >= up.bedrooms
    ) as match_details
  FROM properties p
  CROSS JOIN user_preferences up
  WHERE up.user_id = user_id_param
  AND calculate_match_score(up, p) >= 70
  AND NOT EXISTS (
    SELECT 1 FROM property_matches pm
    WHERE pm.user_id = user_id_param
    AND pm.property_id = p.id
  )
  ORDER BY calculate_match_score(up, p) DESC;
END;
$$ LANGUAGE plpgsql;
