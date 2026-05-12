-- 1. Profiles Table (상담사 정보)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Profiles RLS (보안 규칙) 설정
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "자신의 프로필만 조회 가능" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "자신의 프로필만 수정 가능" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = id);


-- 2. Clients Table (내담자 정보)
CREATE TABLE public.clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  gender TEXT,
  birth_date DATE,
  contact TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Clients RLS (보안 규칙) 설정
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "자신이 등록한 내담자만 조회 가능" 
  ON public.clients FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "자신이 등록한 내담자만 생성 가능" 
  ON public.clients FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "자신이 등록한 내담자만 수정 가능" 
  ON public.clients FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "자신이 등록한 내담자만 삭제 가능" 
  ON public.clients FOR DELETE 
  USING (auth.uid() = user_id);


-- 3. Records Table (상담 기록)
CREATE TABLE public.records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE NOT NULL,
  session_date DATE NOT NULL,
  session_count INTEGER NOT NULL,
  content TEXT NOT NULL,
  future_plan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Records RLS (보안 규칙) 설정
ALTER TABLE public.records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "자신이 등록한 내담자의 기록만 조회 가능" 
  ON public.records FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.clients 
      WHERE id = public.records.client_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "자신이 등록한 내담자의 기록만 생성 가능" 
  ON public.records FOR INSERT 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.clients 
      WHERE id = client_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "자신이 등록한 내담자의 기록만 수정 가능" 
  ON public.records FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM public.clients 
      WHERE id = public.records.client_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "자신이 등록한 내담자의 기록만 삭제 가능" 
  ON public.records FOR DELETE 
  USING (
    EXISTS (
      SELECT 1 FROM public.clients 
      WHERE id = public.records.client_id AND user_id = auth.uid()
    )
  );


-- 4. Auth 자동 연동 트리거 (회원가입 시 자동으로 profiles 테이블 생성)
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
